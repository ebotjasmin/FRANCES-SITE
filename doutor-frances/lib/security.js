export const id=()=>crypto.randomUUID();
export const now=()=>Math.floor(Date.now()/1000);
export const secret=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
const encode=s=>new TextEncoder().encode(s);
export async function hash(text){
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',encode(text))),x=>x.toString(16).padStart(2,'0')).join('');
}
export function check(test,message='Dados inválidos.',status=400){
 if(!test)throw Object.assign(new Error(message),{status});
}
export function str(value,max=100){
 check(typeof value==='string'&&value.trim()&&value.length<=max);
 return value.trim();
}
export function number(value,min,max){
 check(Number.isSafeInteger(value)&&value>=min&&value<=max);
 return value;
}
export function policy(env){
 return {limit:number(+(env.MAX_DEVICES||2),1,50),ttl:number(+(env.SESSION_DAYS||30),1,180)*86400,link:number(+(env.LINK_HOURS||24),1,168)*3600};
}
export const stmt=(db,query,...values)=>values.length?db.prepare(query).bind(...values):db.prepare(query);
export const log=(db,actor,action,entity,target)=>stmt(db,'INSERT INTO logs(ator_id,acao,entidade,entidade_id) VALUES(?,?,?,?)',actor,action,entity,target);
export function response(data={},status=200,cookies=[]){
 const headers=new Headers({'Cache-Control':'private, no-store','Content-Type':'application/json;charset=utf-8','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'"});
 for(const cookie of cookies)headers.append('Set-Cookie',cookie);
 return new Response(JSON.stringify(data),{headers,status});
}
export const cookie=(name,value,age)=>'__Host-drfp-'+name+'='+value+'; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age='+age;
export const readCookie=(req,name)=>(req.headers.get('Cookie')||'').split(/; */).find(s=>s.startsWith('__Host-drfp-'+name+'='))?.split('=')[1]||'';
export async function throttle(db,req,route,max){
 const k=await hash(route+':'+(req.headers.get('CF-Connecting-IP')||'local'));
 const window=Math.floor(now()/300);
 const {total}=await stmt(db,'INSERT INTO limites VALUES(?,?,1) ON CONFLICT(chave) DO UPDATE SET janela=excluded.janela,total=CASE WHEN janela=excluded.janela THEN total+1 ELSE 1 END RETURNING total',k,window).first();
 if(total===max+1)await log(db,'sistema','Tentativas excessivas',route,String(window)).run();
 check(total<=max,'Muitas tentativas. Aguarde cinco minutos.',429);
}
export async function totp(base32,step){
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
 check(/^[A-Z2-7]{32}$/.test(base32),'Configure o autenticador.',503);
 const bits=[...base32].map(c=>alphabet.indexOf(c).toString(2).padStart(5,'0')).join('');
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(bits.match(/.{8}/g),s=>parseInt(s,2)),{name:'HMAC',hash:'SHA-1'},false,['sign']);
 const input=new DataView(new ArrayBuffer(8));
 input.setBigUint64(0,BigInt(step));
 const mac=new DataView(await crypto.subtle.sign('HMAC',key,input));
 return String((mac.getUint32(mac.getUint8(19)&15)&0x7fffffff)%1000000).padStart(6,'0');
}
export async function login(env,req,b){
 const db=env.DB;
 await throttle(db,req,'admin',8);
 check(/^[0-9a-f]{64}$/.test(env.ADMIN_HASH||'')&&env.ADMIN_TOTP,'Acesso administrativo não configurado.',503);
 const step=Math.floor(now()/30), fail='Credenciais inválidas ou código já utilizado.';
 const digest=await hash(str(b.key,160));
 if(b.recovery){
   check(digest===env.ADMIN_HASH&&typeof b.code==='string'&&/^[a-f0-9]{32}$/.test(b.code),fail,401);
   const codeHash=await hash(b.code),token=secret(),session=await hash(token);
   const [result]=await db.batch([
     stmt(db,`UPDATE administradores SET sessao_hash=?,expira_em=unixepoch()+900
       WHERE id='owner' AND status='ativo' AND permissao='admin'
       AND EXISTS(SELECT 1 FROM codigos_reserva WHERE owner='owner' AND digest=?)`,session,codeHash),
     stmt(db,`DELETE FROM codigos_reserva WHERE digest=? AND EXISTS(SELECT 1 FROM administradores WHERE id='owner' AND sessao_hash=?)`,codeHash,session),
     stmt(db,`INSERT INTO logs(ator_id,acao,entidade,entidade_id) SELECT id,'Recuperação','admin',id FROM administradores WHERE sessao_hash=?`,session)
   ]);
   check(result.meta.changes===1,fail,401);
   return response({},200,[cookie('admin',token,900)]);
 }
 const otp=await totp(env.ADMIN_TOTP,step);
 check(digest===env.ADMIN_HASH&&otp===b.code,fail,401);
 const token=secret();
 const admin=await stmt(db,`INSERT INTO administradores(id,nome,identificador_autenticacao,permissao,status,ultimo_totp,sessao_hash,expira_em)
 VALUES('owner','Doutor Francês','titular','admin','ativo',?,?,?)
 ON CONFLICT(id) DO UPDATE SET ultimo_totp=excluded.ultimo_totp,sessao_hash=excluded.sessao_hash,expira_em=excluded.expira_em
 WHERE status='ativo' AND permissao='admin' AND (ultimo_totp IS NULL OR ultimo_totp<excluded.ultimo_totp) RETURNING id`,
 step,await hash(token),now()+3600).first();
 check(admin,fail,401);
 await log(db,'owner','Entrada com autenticação dupla','admin','owner').run();
 return response({},200,[cookie('admin',token,3600)]);
}
export async function activate(env,req,b){
 const db=env.DB,{limit,ttl}=policy(env);
 await throttle(db,req,'ativacao',20);
 const digest=await hash(str(b.token,100));
 const missing='Link inválido, expirado ou já usado. Solicite outro ao professor.';
 const recovery=b.recovery==='yes';
 const backup=secret().slice(0,32);
 const valid=recovery?`SELECT cliente AS cliente_id FROM recuperacao_aluno
 WHERE digest=? AND EXISTS(SELECT 1 FROM autorizados WHERE cliente_id=cliente)`
 :`SELECT cliente_id FROM tokens_ativacao t JOIN autorizados a ON t.acesso_id=a.id
 WHERE t.token_hash=? AND t.utilizado_em IS NULL AND t.revogado_em IS NULL AND t.expira_em>unixepoch()`;
 const owner=await stmt(db,valid,digest).first();
 check(owner,missing,403);
 const user=owner.cliente_id;
 const raw=readCookie(req,'device');
 const device=/^[a-f0-9]{64}$/.test(raw)?raw:secret();
 const deviceHash=await hash(device);
 const token=secret(),session=id(),expires=now()+ttl;
 const deviceQuery='SELECT id FROM dispositivos WHERE cliente_id=? AND identificador=? AND status=\'ativo\'';
 const params=[user,deviceHash];
 const queries=[
  stmt(db,`INSERT INTO dispositivos(id,cliente_id,identificador,nome_dispositivo)
   SELECT ?,cliente_id,?,? FROM (${valid}) WHERE
   (SELECT count(*) FROM sessoes WHERE cliente_id=? AND revogado_em IS NULL AND expira_em>unixepoch())<?
   ON CONFLICT(cliente_id,identificador) DO NOTHING`,id(),deviceHash,str(b.name,50),digest,user,limit),
  stmt(db,`UPDATE sessoes SET revogado_em=unixepoch() WHERE dispositivo_id IN (${deviceQuery}) AND revogado_em IS NULL
    AND cliente_id IN (${valid})`,...params,digest),
  stmt(db,`INSERT INTO sessoes(id,cliente_id,token_hash,dispositivo_id,expira_em)
    SELECT ?,?,?,id,? FROM dispositivos WHERE id IN (${deviceQuery}) AND cliente_id IN (${valid})
    AND (SELECT count(*) FROM sessoes WHERE cliente_id=? AND revogado_em IS NULL AND expira_em>unixepoch())<?`,
    session,user,await hash(token),expires,...params,digest,user,limit),
  stmt(db,`UPDATE tokens_ativacao SET utilizado_em=unixepoch() WHERE token_hash=? AND EXISTS(SELECT 1 FROM sessoes WHERE id=?)`,digest,session),
  stmt(db,`UPDATE dispositivos SET ultimo_acesso=unixepoch(),nome_dispositivo=? WHERE id=(SELECT dispositivo_id FROM sessoes WHERE id=?)`,b.name,session),
  stmt(db,`INSERT INTO logs(ator_id,acao,entidade,entidade_id) SELECT cliente_id,'Ativação','dispositivo',dispositivo_id FROM sessoes WHERE id=?`,session)
 ];
 queries.push(stmt(db,`INSERT INTO recuperacao_aluno(cliente,digest)
 SELECT cliente_id,? FROM sessoes WHERE id=?
 ON CONFLICT(cliente) DO UPDATE SET digest=excluded.digest,criado=unixepoch()`,await hash(backup),session));
 if(recovery){
   queries.push(stmt(db,`UPDATE tokens_ativacao SET revogado_em=unixepoch()
     WHERE utilizado_em IS NULL AND revogado_em IS NULL AND acesso_id IN
     (SELECT id FROM acessos WHERE cliente_id=(SELECT cliente_id FROM sessoes WHERE id=?))`,session));
 }
 const replace=recovery&&b.replace==='yes';
 if(replace)queries.unshift(stmt(db,`UPDATE sessoes SET revogado_em=unixepoch()
    WHERE cliente_id IN (${valid}) AND revogado_em IS NULL AND NOT EXISTS
    (SELECT 1 FROM dispositivos WHERE cliente_id=? AND identificador=? AND status!='ativo')`,digest,...params));
 const results=await db.batch(queries);
 if(results[replace?3:2].meta.changes!==1){
  check(await stmt(db,valid,digest).first(),missing,403);
  await log(db,user,'Limite de sessões ou aparelho bloqueado','cliente',user).run();
  check(false,'Aparelho bloqueado ou limite de sessões atingido. Encerre uma sessão ou procure o professor.',409);
 }
 return response({backup},200,[cookie('device',device,31536000),cookie('student',token,ttl)]);
}

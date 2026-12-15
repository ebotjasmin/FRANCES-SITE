import {localDay} from './stats.js';
import {check,hash,id,stmt,now,response,readCookie,cookie,str,login,activate,throttle,secret,policy} from './security.js';
import {manage} from './manage.js';

async function student(env,request,op,b){
 const db=env.DB;
 const digest=await hash(readCookie(request,'student'));
 const q=(sql,...params)=>stmt(db,sql,...params);
 if(op==='logout'){
    await q('UPDATE sessoes SET revogado_em=unixepoch() WHERE token_hash=? AND revogado_em IS NULL',digest).run();
    return response({},200,[cookie('student','',0)]);
 }
 const session=await q(`SELECT s.id,s.cliente_id AS user,s.dispositivo_id,s.ultimo_acesso,s.expira_em,c.nome FROM sessoes s
 JOIN clientes c ON c.id=s.cliente_id JOIN dispositivos d ON d.id=s.dispositivo_id
 WHERE s.token_hash=? AND d.identificador=? AND s.revogado_em IS NULL AND s.expira_em>unixepoch()
 AND c.status='ativo' AND d.status='ativo'`,digest,await hash(readCookie(request,'device'))).first();
 check(session,'Ative seu acesso ou peça um novo link ao professor.',401);
 const {user}=session;
 if(op==='renew'){
    const token=secret(),ttl=policy(env).ttl;
    const updated=await q('UPDATE sessoes SET token_hash=?,expira_em=? WHERE token_hash=? AND revogado_em IS NULL AND expira_em>unixepoch() RETURNING id',await hash(token),now()+ttl,digest).first();
    check(updated,'Sessão encerrada.',401);
    return response({},200,[cookie('student',token,ttl),cookie('device',readCookie(request,'device'),31536000)]);
 }
 if(now()-session.ultimo_acesso>900)await db.batch([
    q('UPDATE sessoes SET ultimo_acesso=unixepoch() WHERE id=?',session.id),
    q('UPDATE dispositivos SET ultimo_acesso=unixepoch() WHERE id=?',session.dispositivo_id)]);
 if(op==='home'){
    const {results}=await q(`SELECT k.id,k.titulo,k.descricao,k.nivel,a.id aula,a.nivel etapa,a.titulo nome,p.status,p.atualizado_em,p.secao
     FROM autorizados z JOIN cursos k ON k.id=z.curso_id JOIN aulas a ON a.curso_id=k.id
     LEFT JOIN progresso p ON p.cliente_id=z.cliente_id AND p.aula_id=a.id AND p.curso_id=k.id
     WHERE z.cliente_id=? ORDER BY k.titulo,a.ordem,a.id`,user).all();
    return response({name:session.nome,expires:session.expira_em,items:results});
 }
 if(op==='answer'||op==='lesson'||op==='complete'||op==='section'){
    const lesson=await q(`SELECT a.id,a.curso_id,a.titulo,a.nivel,a.conteudo FROM aulas a JOIN autorizados z ON z.curso_id=a.curso_id
       WHERE z.cliente_id=? AND a.id=?`,user,str(b.id)).first();
    check(lesson,'Aula não liberada.',403);
    if(op==='answer'){
      const block=JSON.parse(lesson.conteudo)[str(b.part,40)]?.[str(b.block,5)];
      const item=block?.type==='exercise'?block:block?.questions?.[str(b.index,5)];
      check(item?.answer && typeof b.value==='string');
      const norm=s=>s.normalize('NFC').trim().replace(/’/g,"'").replace(/\s+/g,' ').toLowerCase();
      const hit=[item.answer].flat().some(a=>norm(a)===norm(b.value));
      await q(`INSERT INTO respostas_diarias VALUES(?,?,1,?) ON CONFLICT(dia,aula)
         DO UPDATE SET tentativas=tentativas+1,acertos=acertos+excluded.acertos`,localDay(now()),lesson.id,Number(hit)).run();
      return response({hit});
    }
    const part=op==='section'?str(b.part,40):null;
    if(part)check(Object.hasOwn(JSON.parse(lesson.conteudo),part));
    const result=await q(`INSERT INTO progresso(id,cliente_id,curso_id,aula_id,status,atualizado_em,secao)
     SELECT ?,?,?,?,?,?,COALESCE(?,'') FROM autorizados WHERE cliente_id=? AND curso_id=?
     ON CONFLICT(cliente_id,curso_id,aula_id) DO UPDATE SET
     status=CASE WHEN progresso.status='concluida' THEN 'concluida' ELSE excluded.status END,
     atualizado_em=excluded.atualizado_em,secao=COALESCE(?,progresso.secao) RETURNING secao`,
     id(),user,lesson.curso_id,lesson.id,op==='complete'?'concluida':'iniciada',Date.now(),part,user,lesson.curso_id,part).first();
    check(result,'Aula não liberada.',403);
    return response(op==='lesson'?{...lesson,secao:result.secao}:{});

 }
 check(false,'Recurso indisponível.',404);
}

export async function handle(request,env){
 try {
    const url=new URL(request.url);
    check(env.ORIGIN && url.origin===env.ORIGIN && (url.protocol==='https:'||url.hostname==='127.0.0.1'),'Ambiente não autorizado.',403);
    check(env.DB,'Serviço indisponível.',503);
    const op=url.pathname.split('/').at(-1);
    if(url.pathname==='/portal/catalog' && request.method==='GET'){
        return response((await env.DB.prepare("SELECT titulo,descricao,nivel,preco_centavos FROM cursos WHERE status='publicado' ORDER BY titulo").all()).results);
    }
    check(request.method==='POST','Método inválido.',405);
    check(request.headers.get('Origin')===env.ORIGIN && request.headers.get('Content-Type')==='application/json','Origem inválida.',403);
    const limit=op==='admin'?260000:2048;
    check(Number(request.headers.get('Content-Length'))<=limit,'Requisição muito grande.',413);
    const raw=await request.text();
    check(raw.length<=limit,'Requisição muito grande.',413);
    let body;
    try{body=JSON.parse(raw)}catch{check(false)}
    check(body && typeof body==='object' && !Array.isArray(body));
    if(op==='pix-demo' && typeof env.localPix==='function')return await env.localPix(body);
    if(op==='login')return await login(env,request,body);
    if(op==='activate')return await activate(env,request,body);
    if(op==='admin'){
       const admin=await stmt(env.DB,"SELECT id FROM administradores WHERE sessao_hash=? AND expira_em>unixepoch() AND status='ativo' AND permissao='admin'",await hash(readCookie(request,'admin'))).first();
       if(!admin)await throttle(env.DB,request,'painel',25);
       check(admin,'Entre novamente com a autenticação em duas etapas.',401);
       return await manage(env,request,body,admin.id);
    }
    return await student(env,request,op,body);
 }catch(err){
    if(err.status && err.status>=400&&err.status<=599)return response({error:err.message},err.status);
    if(/constraint|SQLITE_CONSTRAINT/i.test(String(err)))return response({error:'Confira duplicidades, valor, cadastro e situação do curso.'},409);
    return response({error:'Não foi possível concluir. Tente novamente.'},503);
 }
}

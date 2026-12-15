import {stats} from './stats.js';
import {createOffer,quote,purchase} from './offers.js';
import {readCookie,throttle,totp,hash,id,secret,check,number,str,now,stmt,log,policy,response,cookie} from './security.js';
export async function manage(env,req,b,admin){
 const db=env.DB;
 const q=(sql,...params)=>stmt(db,sql,...params);
 const rows=async(...args)=>(await q(...args).all()).results;
 const write=async (action,entity,key,...commands)=>{
  await db.batch([...commands,log(db,admin,action,entity,key)]);
  return response({id:key});
 };
 const {op}=b;
 if(op==='backup'&&typeof env.localBackup==='function')return response(await env.localBackup());
 if(op==='safety'){
   const count=await q('SELECT count(*) total FROM codigos_reserva WHERE owner=?',admin).first();
   const events=await rows('SELECT acao,data_evento FROM logs WHERE ator_id=? ORDER BY id DESC LIMIT 12',admin);
   return response({remaining:count.total,events,latest:env.latest});
 }
 if(op==='rotate'){
   await throttle(db,req,'rotate',5);
   const step=Math.floor(now()/30);
   check(admin==='owner' && await hash(str(b.key,160))===env.ADMIN_HASH && b.code===await totp(env.ADMIN_TOTP,step),'Confirme a identidade.',403);
   check(await q('SELECT id FROM administradores WHERE id=? AND (ultimo_totp IS NULL OR ultimo_totp<?)',admin,step).first(),'Aguarde um novo código.',403);
   const codes=Array.from({length:8},()=>secret().slice(0,32));
   const hashes=await Promise.all(codes.map(hash));
   const [result]=await db.batch([
     q(`INSERT INTO logs(ator_id,acao,entidade,entidade_id) VALUES('owner','Códigos renovados','admin',
       (SELECT id FROM administradores WHERE id=? AND sessao_hash=? AND expira_em>unixepoch() AND (ultimo_totp IS NULL OR ultimo_totp<?)))`,admin,await hash(readCookie(req,'admin')),step),
     q('UPDATE administradores SET ultimo_totp=? WHERE id=?',step,admin),
     q('DELETE FROM codigos_reserva WHERE owner=?',admin),
     ...hashes.map(d=>q('INSERT INTO codigos_reserva(digest,owner) VALUES(?,?)',d,admin))
   ]);
   check(result.meta.changes===1,'Aguarde um novo código.',403);
   return response({codes});
 }
 if(op==='stats')return stats(db,b.days);
 if(op==='exit'){
    await write('Saída','admin',admin,q('UPDATE administradores SET sessao_hash=NULL WHERE id=?',admin));
    return response({},200,[cookie('admin','',0)]);
 }
 if(op==='overview'){
    const [summary,top,logs,courses]=await db.batch([
     q(`SELECT count(*) AS alunos,coalesce(sum(status='ativo'),0) AS ativos,coalesce(sum(status='bloqueado'),0) AS bloqueados,
     (SELECT count(*) FROM pagamentos WHERE status='confirmado') AS vendas,
     (SELECT coalesce(sum(valor_centavos),0) FROM pagamentos WHERE status='confirmado') AS receita,
     (SELECT count(*) FROM autorizados) AS acessos FROM clientes`),
     q(`SELECT k.titulo,count(*) AS vendas FROM acessos a JOIN pagamentos p ON p.id=a.pagamento_id JOIN cursos k ON k.id=a.curso_id
      WHERE p.status='confirmado' GROUP BY k.id ORDER BY vendas DESC LIMIT 5`),
     q('SELECT acao,entidade,data_evento FROM logs ORDER BY id DESC LIMIT 15'),
     q('SELECT k.*,(SELECT count(*) FROM aulas WHERE curso_id=k.id) AS aulas FROM cursos k ORDER BY titulo')
    ]);
    return response({summary:summary.results[0],top:top.results,logs:logs.results,courses:courses.results,limit:policy(env).limit});
 }
 if(op==='search'){
    const text=String(b.search||'').trim().slice(0,120);
    return response(await rows(`SELECT id,nome,email,telefone,status FROM clientes WHERE instr(lower(nome),lower(?)) OR instr(lower(email),lower(?)) OR instr(telefone,?)
      ORDER BY nome LIMIT 51 OFFSET ?`,text,text,text,number(b.offset??0,0,10000000)));
 }
 if(op==='client'){
    const key=str(b.id);
    const client=await q("SELECT * FROM clientes WHERE id=?",key).first();
    check(client,'Aluno não encontrado.',404);
    const sales=await rows(`SELECT a.id,k.titulo,a.status,(SELECT pedido FROM conciliacoes_pix WHERE pagamento=p.id) pedido,(SELECT count(*) FROM acessos WHERE pagamento_id=p.id) tamanho,p.valor_centavos,p.referencia_pagamento,p.data_pagamento,p.metodo_pagamento,
      EXISTS(SELECT 1 FROM autorizados z WHERE z.id=a.id) AS liberado
      FROM acessos a JOIN pagamentos p ON a.pagamento_id=p.id JOIN cursos k ON k.id=a.curso_id WHERE a.cliente_id=? ORDER BY p.data_pagamento DESC`,key);
    const devices=await rows(`SELECT d.id,d.nome_dispositivo,d.status,d.ultimo_acesso,EXISTS(SELECT 1 FROM sessoes s WHERE s.dispositivo_id=d.id
     AND s.revogado_em IS NULL AND s.expira_em>unixepoch()) AS conectado FROM dispositivos d WHERE d.cliente_id=? ORDER BY d.ultimo_acesso DESC`,key);
    return response({client,sales,devices});
 }
 if(op==='saveClient'){
    const name=str(b.nome,120),email=b.email?str(b.email,254).toLowerCase():null,phone=b.telefone?str(b.telefone,24).replace(/[ ()+-]/g,''):null;
    check((phone||email)&&(!phone||/^\d{8,15}$/.test(phone))&&(!email||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)),'Informe um e-mail ou telefone válido.');
    const key=b.id?str(b.id):id();
    return write(b.id?'Editar cadastro':'Cadastrar aluno','cliente',key,b.id?
      q('UPDATE clientes SET nome=?,email=?,telefone=?,atualizado_em=unixepoch() WHERE id=?',name,email,phone,key):
      q('INSERT INTO clientes(id,nome,email,telefone) VALUES(?,?,?,?)',key,name,email,phone));
 }
 if(op==='course'){
    const key=b.id?str(b.id):id();
    const values=[str(b.titulo,130),str(b.descricao,800),str(b.nivel,32),b.price===null?null:number(b.price,1,99999999),b.status];
    check(['rascunho','inativo','publicado'].includes(b.status));
    if(b.status==='publicado')check(values[3]&&await q('SELECT 1 FROM aulas WHERE curso_id=? LIMIT 1',key).first(),'Defina o preço e inclua uma aula antes de publicar.');
    return write('Salvar formação','curso',key,b.id?q('UPDATE cursos SET titulo=?,descricao=?,nivel=?,preco_centavos=?,status=? WHERE id=?',...values,key):
      q('INSERT INTO cursos(titulo,descricao,nivel,preco_centavos,status,id) VALUES(?,?,?,?,?,?)',...values,key));
 }
 if(op==='validateChapter'){validateLesson(b.modules);return response({});}
 if(op==='lessons'){
   const course=str(b.course);
   return response(await rows(`WITH versions AS (
      SELECT aula,max(versao) AS v FROM versoes_aulas WHERE curso=? GROUP BY aula
   )
   SELECT a.id,a.titulo,a.nivel,a.ordem,coalesce(v.versao,0) AS revision,v.estado FROM aulas a
   LEFT JOIN versions x ON x.aula=a.id LEFT JOIN versoes_aulas v ON v.versao=x.v WHERE a.curso_id=?
   UNION ALL SELECT v.aula,json_extract(v.dados,'$.titulo'),json_extract(v.dados,'$.nivel'),json_extract(v.dados,'$.ordem'),v.versao,v.estado
   FROM versions x JOIN versoes_aulas v ON v.versao=x.v WHERE NOT EXISTS(SELECT 1 FROM aulas WHERE id=x.aula)
   ORDER BY 4,1`,course,course));
 }
 if(op==='editLesson'){
   const key=str(b.id),course=str(b.course);
   const history=await rows('SELECT versao,estado,criado FROM versoes_aulas WHERE aula=? AND curso=? ORDER BY versao DESC',key,course);
   const version=b.version??history[0]?.versao;
   const data=version?JSON.parse((await q('SELECT dados FROM versoes_aulas WHERE aula=? AND curso=? AND versao=?',key,course,number(version,1,Number.MAX_SAFE_INTEGER)).first())?.dados||'null'):
    await q('SELECT * FROM aulas WHERE id=? AND curso_id=?',key,course).first();
   check(data,'Aula indisponível.',404);
   return response({...data,history,revision:history[0]?.versao||0});
 }
 if(op==='draft'||op==='lesson'){
   const course=str(b.course),key=b.id?str(b.id):id();
   const original=await q('SELECT * FROM aulas WHERE id=?',key).first();
   const last=await q('SELECT curso,versao FROM versoes_aulas WHERE aula=? ORDER BY versao DESC LIMIT 1',key).first();
   check(!b.id||original?.curso_id===course||last?.curso===course);
   check((last?.versao||0)===b.revision,'Recarregue a versão.',409);
   const data={id:key,curso_id:course,titulo:str(b.titulo,180),nivel:str(b.nivel,32),ordem:number(b.ordem,1,99999),conteudo:validateLesson(b.modules)};
   const version=(state,value)=>q('INSERT INTO versoes_aulas(aula,curso,autor,estado,dados) VALUES(?,?,?,?,?)',key,course,admin,state,JSON.stringify(value));
   const cmds=[];
   if(original&&!last)cmds.push(version('original',original));
   cmds.push(version(op==='draft'?'rascunho':'publicado',data));
   if(op==='lesson')cmds.push(q(`INSERT INTO aulas(id,curso_id,titulo,nivel,ordem,conteudo) VALUES(?,?,?,?,?,?)
     ON CONFLICT(id) DO UPDATE SET titulo=excluded.titulo,nivel=excluded.nivel,ordem=excluded.ordem,conteudo=excluded.conteudo`,
     key,course,data.titulo,data.nivel,data.ordem,data.conteudo));
   return write(op==='draft'?'Rascunho':'Publicação','aula',key,...cmds);
 }
 if(op==='offers')return response(await rows(`SELECT o.*,c.nome, count(u.pagamento) usos, coalesce(sum(u.pago),0) receita FROM ofertas o LEFT JOIN usos_oferta u ON u.oferta=o.id LEFT JOIN clientes c ON c.id=o.cliente GROUP BY o.id ORDER BY o.rowid DESC`));
 if(op==='offer'){
   const key=id();
   return write('Criar oferta','oferta',key,createOffer(db,b,key));
 }
 if(op==='toggleOffer')return write('Alterar oferta','oferta',str(b.id),q('UPDATE ofertas SET ativa=? WHERE id=?',b.active?1:0,b.id));
 if(op==='quote')return response(await quote(db,b));
 if(op==='orders'){
   return response(await rows(`SELECT numero,resumo,criado${env.localPix?',declarado':''} FROM pedidos_pix
     WHERE cliente=? AND NOT EXISTS(SELECT 1 FROM conciliacoes_pix WHERE pedido=numero)
     ORDER BY criado DESC`,str(b.client)));
 }
 if(op==='order'){
   const client=str(b.client),summary=await quote(db,b);
   check(b.price===summary.price,'Preço alterado.',409);
   const order='DRF'+id().replaceAll('-','').slice(0,16).toUpperCase();
   await write('Commande PIX','pedido',order,q(`INSERT INTO pedidos_pix(numero,cliente,resumo,contato)
     VALUES(?,?,?,(SELECT json_array(email,telefone) FROM clientes WHERE id=? AND status='ativo'))`,
     order,client,JSON.stringify(summary),client));
   return response({order,...summary});
 }
 if(op==='pix'||op==='link'){
    const cmds=[];
    const key=op==='pix'?id():str(b.id);
    if(op==='pix')cmds.push(...await purchase(db,b,key));
    const token=secret(),expires=now()+policy(env).link;
    cmds.push(q('UPDATE tokens_ativacao SET revogado_em=unixepoch() WHERE acesso_id=? AND utilizado_em IS NULL AND revogado_em IS NULL',key),
      q('INSERT INTO tokens_ativacao(id,acesso_id,token_hash,expira_em) VALUES(?,(SELECT id FROM autorizados WHERE id=?),?,?)',id(),key,await hash(token),expires));
    await write(op==='pix'?'PIX confirmado e acesso liberado':'Novo link','acesso',key,...cmds);
    return response({expires,url:env.ORIGIN+'/area/#ativar='+token});
 }
 if(op==='control'){
    const key=str(b.id);
    const table=({cliente:'clientes',acesso:'acessos',dispositivo:'dispositivos'})[b.entity];
    check(typeof table==='string' && ['ativo','bloqueado','revogar'].includes(b.action));
    const cmds=[];
    if(b.action!=='revogar'){
       const suffix=b.entity==='cliente'?',atualizado_em=unixepoch()':b.entity==='acesso'?",data_bloqueio=CASE WHEN ?='bloqueado' THEN unixepoch() END":'';
       cmds.push(q('UPDATE '+table+' SET status=?'+suffix+' WHERE id=?',b.action,...(b.entity==='acesso'?[b.action]:[]),key));
    }
    if(b.action!=='ativo'){
       if(b.entity==='cliente')cmds.push(q('DELETE FROM recuperacao_aluno WHERE cliente=?',key));
       if(b.entity!=='dispositivo')cmds.push(q('UPDATE tokens_ativacao SET revogado_em=unixepoch() WHERE utilizado_em IS NULL AND revogado_em IS NULL AND acesso_id IN (SELECT id FROM acessos WHERE '+(b.entity==='cliente'?'cliente_id':'id')+'=?)',key));
       if(b.entity!=='acesso')cmds.push(q('UPDATE sessoes SET revogado_em=unixepoch() WHERE revogado_em IS NULL AND '+(b.entity==='cliente'?'cliente_id':'dispositivo_id')+'=?',key));
       else check(b.action!=='revogar');
    }
    return write(({ativo:'Reativação',bloqueado:'Bloqueio',revogar:'Revogação de sessões'})[b.action],b.entity,key,...cmds);
 }
 check(false,'Operação desconhecida.',404);
}
function validateLesson(modules){
 const json=JSON.stringify(modules);
 check(modules && !Array.isArray(modules) && json && json.length<=60000 && Object.keys(modules).length>0);
 for(const [name,blocks] of Object.entries(modules)){
    check(['lecon','dialogue','vocabulaire','exercices','prononciation','lecture','production','evaluation'].includes(name)&&Array.isArray(blocks)&&blocks.length>0);
    for(const b of blocks){
        check(b&&['title','tip','paragraph','example','table','practice','dialogue','exercise','evaluation'].includes(b.type));
        for(const k of ['pt','solution','title'])check(b[k]==null||typeof b[k]==='string');
        if(b.type==='dialogue'){check(Array.isArray(b.lines)&&b.lines.length);for(const l of b.lines){str(l.text,10000);for(const k of ['speaker','translation'])check(l[k]==null||typeof l[k]==='string')}}
        else if(b.type==='table')check(Array.isArray(b.headers)&&Array.isArray(b.rows)&&b.headers.length&&b.headers.every(x=>typeof x==='string')&&b.rows.every(r=>Array.isArray(r)&&r.length===b.headers.length&&r.every(x=>typeof x==='string')));
        else if(b.type==='example')str(b.fr,10000);
        else if(['exercise','evaluation'].includes(b.type)){
          const questions=b.type==='exercise'?[b]:b.questions;
          check(Array.isArray(questions)&&questions.length);
          for(const item of questions){
            str(item.question,5000);check(item.explanation==null||typeof item.explanation==='string');
            const answers=[item.answer].flat();
            check(answers.length && answers.every(a=>typeof a==='string'&&a.trim()));
            if(item.options)check(Array.isArray(item.options)&&item.options.every(o=>typeof o==='string')&&answers.some(a=>item.options.includes(a)));
          }
        } else str(b.text,20000);
    }
 }
 return json;
}

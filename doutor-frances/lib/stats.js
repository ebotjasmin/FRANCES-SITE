import {check,stmt,now,response} from './security.js';
const day=86400,offset=4*3600;
export const localDay=seconds=>Math.floor((seconds-offset)/day);
export async function stats(db,days){
 check([7,30,90,365].includes(days));
 const end=localDay(now())+1,start=end-2*days;
 const since=start*day+offset,until=end*day+offset;
 const [sales,users,results,courses]=await db.batch([
  stmt(db,`SELECT CAST((data_pagamento-14400)/86400 AS INTEGER) d,
    sum(status='confirmado') sales,sum(status='estornado') refunds,
    sum(CASE WHEN status='confirmado' THEN valor_centavos ELSE 0 END) revenue,
    sum(CASE WHEN status='estornado' THEN valor_centavos ELSE 0 END) returned
    FROM pagamentos WHERE data_pagamento>=? AND data_pagamento<? GROUP BY d`,since,until),
  stmt(db,'SELECT CAST((criado_em-14400)/86400 AS INTEGER) d,count(*) users FROM clientes WHERE criado_em>=? AND criado_em<? GROUP BY d',since,until),
  stmt(db,`SELECT r.dia d,a.id,a.titulo title,a.nivel level,r.tentativas attempts,r.acertos hits
    FROM respostas_diarias r JOIN aulas a ON a.id=r.aula WHERE dia>=? AND dia<?`,start,end),
  stmt(db,`WITH sizes AS (SELECT curso_id,count(*) n FROM aulas GROUP BY curso_id),
   learners AS (SELECT z.curso_id,z.cliente_id,count(p.id) started,
      coalesce(sum(p.status='concluida'),0) finished,max(p.atualizado_em) last
      FROM autorizados z LEFT JOIN progresso p ON z.cliente_id=p.cliente_id AND z.curso_id=p.curso_id
      GROUP BY z.curso_id,z.cliente_id)
   SELECT c.titulo title,s.n chapters,count(l.cliente_id) enrolled,coalesce(sum(l.finished),0) finished,
    coalesce(sum(l.finished=s.n),0) complete,
    coalesce(sum(l.started>0 AND l.finished<s.n AND l.last<?),0) inactive
    FROM cursos c JOIN sizes s ON s.curso_id=c.id LEFT JOIN learners l ON c.id=l.curso_id
    WHERE c.status='publicado' GROUP BY c.id ORDER BY enrolled DESC`,(now()-30*day)*1000)
 ]);
 const rows=Array.from({length:2*days},(_,i)=>({date:new Date((i+start)*day*1000).toISOString().slice(0,10),sales:0,revenue:0,returned:0,refunds:0,users:0,attempts:0,hits:0}));
 for(const {d,...values} of [...sales.results,...users.results])Object.assign(rows[d-start],values);
 const chapters=new Map();
 for(const {d,id,title,level,attempts,hits} of results.results){
  rows[d-start].attempts+=attempts;rows[d-start].hits+=hits;
  if(d<end-days)continue;
  const item=chapters.get(id)||{id,title,level,attempts:0,hits:0};
  item.attempts+=attempts;item.hits+=hits;chapters.set(id,item);
 }
 return response({previous:rows.slice(0,days),current:rows.slice(days),courses:courses.results,
  chapters:[...chapters.values()].sort((a,b)=>a.hits/a.attempts-b.hits/b.attempts)});
}

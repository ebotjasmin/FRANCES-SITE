import {check,id,number,str,stmt,now} from './security.js';

export function createOffer(db,b,key){
 const ids=b.courses;
 check(Array.isArray(ids)&&ids.length>0&&ids.length<=12&&new Set(ids).size===ids.length);
 ids.forEach(k=>str(k));
 const code=b.code?str(b.code,40).toUpperCase():null;
 check(!code||/^[A-Z0-9_-]{3,40}$/.test(code));
 check(['fixed','percent','price'].includes(b.kind));
 const amount=number(b.amount,1,b.kind==='percent'?99:99999999);
 const start=number(b.start,0,9999999999),end=number(b.end,start+1,9999999999);
 return stmt(db,`INSERT INTO ofertas(id,titulo,cursos,codigo,tipo,valor,inicio,fim,limite,cliente,antigos)
 VALUES(?,?,(SELECT ? WHERE (SELECT count(*) FROM cursos WHERE status='publicado' AND preco_centavos>0 AND id IN (SELECT value FROM json_each(?)))=?),?,?,?,?,?,?,?,?)`,
 key,str(b.title,100),JSON.stringify(ids),JSON.stringify(ids),ids.length,code,b.kind,amount,start,end,number(b.limit,1,1000000),b.client||null,b.alumni?1:0);
}

export async function quote(db,b){
 const client=str(b.client);
 const offer=b.offer?await stmt(db,'SELECT * FROM ofertas WHERE id=?',str(b.offer)).first():null;
 check(!b.offer||offer,'Oferta indisponível.',409);
 if(offer){
   check(offer.ativa&&offer.inicio<=now()&&now()<offer.fim&&(!offer.cliente||offer.cliente===client),'Oferta indisponível.',409);
   check(!offer.codigo||offer.codigo===String(b.code||'').trim().toUpperCase(),'Cupom inválido.',409);
   if(offer.antigos)check(await stmt(db,'SELECT 1 FROM autorizados WHERE cliente_id=?',client).first(),'Oferta reservada.',409);
   const usage=await stmt(db,'SELECT count(*) n,max(cliente=?) used FROM usos_oferta WHERE oferta=?',client,offer.id).first();
   check(usage.n<offer.limite&&!usage.used,'Limite atingido.',409);
 }
 const ids=offer?JSON.parse(offer.cursos):[str(b.course)];
 const {results}=await stmt(db,`SELECT id,titulo,preco_centavos FROM cursos WHERE status='publicado' AND preco_centavos>0
 AND id IN (SELECT value FROM json_each(?)) ORDER BY id`,JSON.stringify(ids)).all();
 check(results.length===ids.length,'Formação indisponível.',409);
 const original=results.reduce((sum,c)=>sum+c.preco_centavos,0);
 let price=original;
 if(offer){
   if(offer.tipo==='percent')price=Math.round(original*(100-offer.valor)/100);
   if(offer.tipo==='fixed')price-=offer.valor;
   if(offer.tipo==='price')price=offer.valor;
 }
 check(price>0&&price<=original&&price<=99999999,'Preço inválido.',409);
 return {price,original,items:results,offer:offer?.id||null};
}
export async function purchase(db,b,key){
 const client=str(b.client),payment=id(),reference=str(b.reference,100).toUpperCase();
 check(b.confirmed===true&&/^[A-Z0-9._-]{5,100}$/.test(reference));
 const order=str(b.order);
 const pending=await stmt(db,`SELECT resumo FROM pedidos_pix WHERE numero=? AND cliente=?
   AND NOT EXISTS(SELECT 1 FROM conciliacoes_pix WHERE pedido=numero)`,order,client).first();
 check(pending,'Pedido indisponível.',409);
 const summary=JSON.parse(pending.resumo);
 const {price,original,items,offer}=summary;
 const coupon=offer?await stmt(db,'SELECT codigo FROM ofertas WHERE id=?',offer).first():null;
 const current=await quote(db,{client,offer,course:items[0].id,code:coupon?.codigo});
 check(JSON.stringify(current)===pending.resumo,'Oferta alterada. Confira o pedido.',409);
 check(b.price===price,'Preço alterado.',409);
 const cmds=[stmt(db,`INSERT INTO pagamentos(id,cliente_id,valor_centavos,metodo_pagamento,referencia_pagamento,status)
 VALUES(?,?,?,'pix',?,'confirmado')`,payment,client,price,reference)];
 if(offer)cmds.push(stmt(db,`INSERT INTO usos_oferta(pagamento,oferta,cliente,original,pago)
 VALUES(?,(SELECT id FROM ofertas WHERE id=? AND ativa=1 AND inicio<=unixepoch() AND fim>unixepoch()
 AND (cliente IS NULL OR cliente=?) AND (antigos=0 OR EXISTS(SELECT 1 FROM autorizados WHERE cliente_id=?))
 AND (SELECT count(*) FROM usos_oferta WHERE oferta=ofertas.id)<limite),?,?,?)`,payment,offer,client,client,client,original,price));
 items.forEach((c,i)=>cmds.push(stmt(db,`INSERT INTO acessos(id,cliente_id,curso_id,pagamento_id)
 VALUES(?,?,(SELECT id FROM cursos WHERE id=? AND preco_centavos=? AND status='publicado'
 AND EXISTS(SELECT 1 FROM clientes WHERE id=? AND status='ativo')),?)`,i?id():key,client,c.id,c.preco_centavos,client,payment)));
 cmds.push(stmt(db,`INSERT INTO conciliacoes_pix(pedido,pagamento)
 VALUES((SELECT numero FROM pedidos_pix p JOIN clientes c ON c.id=p.cliente
 WHERE numero=? AND p.cliente=? AND p.contato=json_array(c.email,c.telefone)),?)`,order,client,payment));
 return cmds;
}

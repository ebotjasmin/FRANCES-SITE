import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
type Question={question:string;options?:string[];answer:string|string[];explanation:string};
type Block=
 | {type:"paragraph"|"title"|"practice"|"tip";text:string;title?:string;solution?:string}
 | {type:"example";fr:string;pt:string}
 | {type:"table";headers:string[];rows:string[][]}
 | {type:"dialogue";lines:{speaker:string;text:string;translation?:string}[]}
 | {type:"exercise"} & Question
 | {type:"evaluation";questions:Question[]};
type Entry={id:string;level:string;title:string};
type Chapter=Entry & {modules:Record<string,Block[]>};
const names:Record<string,string>={lecon:"Lição",vocabulaire:"Vocabulário",dialogue:"Diálogo",exercices:"Exercícios",prononciation:"Pronúncia",evaluation:"Avaliação"};
const normalize=(s:string)=>s.normalize("NFC").trim().replace(/’/g,"'").replace(/\s+/g," ").toLowerCase();
type Attempt={id:string;part:string;block:string};
function Quiz({questions,attempt}:{questions:Question[];attempt?:Attempt}){
 const [offline,warn]=useState(false);
 const [answers,set]=useState<Record<number,boolean>>({});
 const [round,reset]=useState(0);
 const score=Object.values(answers).filter(Boolean).length;
 return <div className="quiz" key={round}>
 {offline&&<p role="status">Não foi possível registrar uma resposta nas estatísticas.</p>}
 <p role="status">Acertos: {score} / {questions.length}</p>
 {questions.map((q,i)=>{
   const correct=[q.answer].flat();
   function submit(value:string){
     if(attempt)void api("answer",{...attempt,index:String(i),value}).catch(()=>warn(true));
     set(prev=>({...prev,[i]:correct.some(a=>normalize(a)===normalize(value))}));
   }
   return <fieldset key={i} disabled={answers[i]===true}>
     <legend>{i+1}. {q.question}</legend>
     {q.options?.length?q.options.map((o,j)=><button key={j} className="study-line" onClick={()=>submit(o)}>{o}</button>):
     <form onSubmit={e=>{e.preventDefault();submit(String(new FormData(e.currentTarget).get("answer")))}}>
       <input name="answer" aria-label="Sua resposta" placeholder="Sua resposta" required/><button>Verificar</button></form>}
     {answers[i]!==undefined && <p role="status">{answers[i]?<><b>Très bien ! {correct[0]}</b> {q.explanation}</>:"Tente de novo."}</p>}
   </fieldset>
 })}
 <button onClick={()=>{set({});reset(round+1)}}>Refazer</button>
 </div>
}
function Content({b,attempt}:{b:Block;attempt?:Attempt}){
 switch(b.type){
 case "title":return <h2>{b.text}</h2>;
 case "example":return <p><b lang="fr">{b.fr}</b><br/>{b.pt}</p>;
 case "table":return <div className="book-table" tabIndex={0}><table><thead><tr>{b.headers.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{b.rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
 case "dialogue":return b.lines.map((l,i)=><div key={i}><b>{l.speaker} </b><span lang="fr">{l.text}</span>{l.translation&&<details><summary>Tradução</summary>{l.translation}</details>}</div>);
 case "exercise":return <Quiz attempt={attempt} questions={[b]}/>;
 case "evaluation":return <Quiz attempt={attempt} questions={b.questions}/>;
 default:return <div>{b.title&&<b>{b.title}</b>}<p>{b.text}</p>{b.solution&&<details><summary>Ver correção</summary>{b.solution}</details>}</div>
 }
}
type Progress={id:string;part:string;done:string[]};
const storage="df-local-book-1";
function load():Progress{
 try{
 const p=JSON.parse(localStorage.getItem(storage)||"null");
 if(typeof p?.id==="string"&&typeof p.part==="string"&&Array.isArray(p.done))return p;
 }catch{}
 return {id:"",part:"",done:[]};
}
type Row={curso_id?:string;id:string;aula:string;etapa:string;nome:string;status:string;atualizado_em:number;secao:string};
export async function api(op:string, body:Record<string,string>={}){
 const r=await fetch("/portal/"+op,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),cache:"no-store"});
 const data=await r.json();
 if(!r.ok)throw Error(data.error||"Serviço indisponível.");
 return data;
}
export default function Book({home,remote=false,course="bolso",bookTitle="Français no Bolso"}:{home:boolean;remote?:boolean;course?:string;bookTitle?:string}){
 const [list,setList]=useState<Entry[]>([]);
 const [chapter,show]=useState<Chapter>();
 const [p,set]=useState<Progress>(()=>remote?{id:"",part:"",done:[]}:load());
 const [level,filter]=useState(p.id.slice(0,2)||"A1");
 const [request,open]=useState("");
 const [error,fail]=useState(false);
 const [temp,warn]=useState(false);
 const [retry,refresh]=useState(0);
 useEffect(()=>{
   if(remote){
     let active=true;
     api(request?"lesson":"home",request?{id:request}:{}).then(data=>{
       if(!active)return;
       if(request){
         show({id:data.id,title:data.titulo,level:data.nivel,modules:JSON.parse(data.conteudo)});
         set(prev=>({...prev,part:data.secao}));
       }else{
         const rows:Row[]=data.items.filter((r:Row)=>r.id===course);
         if(!rows.length)throw Error();
         const latest=rows.filter(r=>r.atualizado_em).sort((a,b)=>b.atualizado_em-a.atualizado_em)[0];
         setList(rows.map(r=>({id:r.aula,title:r.nome,level:r.etapa})));
         set({id:latest?.aula||"",part:latest?.secao||"",done:rows.filter(r=>r.status==="concluida").map(r=>r.aula)});
         filter(latest?.etapa||rows[0].etapa);
       }
     }).catch(()=>{if(active)fail(true)});
     return ()=>{active=false};
   }
   const abort=new AbortController();
   fetch("/_book/"+(request||"catalog"),{signal:abort.signal,headers:{"X-DrF-Preview":"local"}})
   .then(r=>{if(!r.ok)throw Error();return r.json()})
   .then(data=>{if(!abort.signal.aborted){if(request)show(data);else setList(data)}})
   .catch(()=>{if(!abort.signal.aborted)fail(true)});
   return ()=>abort.abort();
 },[request,retry,remote,course]);
 function save(data:Progress){
   set(data);
   if(remote)return;
   try{localStorage.setItem(storage,JSON.stringify(data))}catch{warn(true)}
 }
 function top(){window.scrollTo({top:0,behavior:"instant"})}
 function enter(c?:Entry,done=p.done){
   show(undefined);open(c?.id||"");top();fail(false);
   if(c){filter(c.level);save({id:c.id,part:c.id===p.id?p.part:"",done})}
   else save({...p,done});
 }
 const current=list.find(c=>c.id===p.id)||list[0];
 const next=list[list.indexOf(current)+1];
 const parts=Object.keys(chapter?.modules||{});
 const part=parts.includes(p.part)?p.part:parts[0];
 const following=parts[parts.indexOf(part)+1];
 const [busy,lock]=useState(false);
 async function change(name:string){
   lock(true);
   try{
     if(remote)await api("section",{id:p.id,part:name});
     save({...p,part:name});top();
   }catch{fail(true)}finally{lock(false)}
 }
 async function finish(){
   lock(true);
   try{
     if(remote)await api("complete",{id:p.id});
     enter(next,[...new Set([...p.done,chapter!.id])]);
   }catch{fail(true)}finally{lock(false)}
 }
 if(error)return <section>Não foi possível abrir o livro ou salvar a alteração. Verifique sua conexão e seu acesso.<button onClick={()=>{fail(false);refresh(retry+1)}}>Tentar novamente</button></section>;
 if(!list.length||(request&&!chapter))return <p role="status">Carregando…</p>;
 return <div className="book" inert={busy}>
 {temp&&<p>Progresso temporário neste aparelho.</p>}
 {!chapter?<>
 <div className="study-hero">
 <small>{bookTitle} · {current.id}</small>
 <h2>{current.title}</h2>
 <button onClick={()=>enter(current)}>{p.id?"Continuar estudando":"Começar a estudar"} <ArrowRight size={18}/></button>
 </div>
 <section><div className="study-row"><h2>{home?"Meu percurso":bookTitle}</h2><b>{p.done.length} de {list.length} capítulos</b></div>
 <progress max={list.length} value={p.done.length} aria-label="Capítulos concluídos"/>
 <div className="parts">{[...new Set(list.map(c=>c.level))].map(l=><button key={l} aria-pressed={l===level} onClick={()=>filter(l)}>{l}</button>)}</div>
 {list.filter(c=>c.level===level).map(c=><button key={c.id} className="study-line" onClick={()=>enter(c)}><b>{c.id}</b>{c.title}{p.done.includes(c.id)?<Check aria-label="Concluído"/>:<ArrowRight size={16}/>}</button>)}
 </section></>:<>
 <button onClick={()=>enter()}>← Voltar à biblioteca</button>
 <small>{bookTitle} · {chapter.id}</small><h2>{chapter.title}</h2>
 <div className="parts">{parts.map(k=><button key={k} aria-pressed={k===part} onClick={()=>change(k)}>{names[k]}</button>)}</div>
 <section key={chapter.id+part}>{chapter.modules[part].map((b,i)=><Content key={i} b={b} attempt={remote?{id:chapter.id,part,block:String(i)}:undefined}/>)}</section>
 {following&&<button className="study-next" onClick={()=>change(following)}>Avançar · {names[following]} →</button>}
 <button onClick={finish}>{next?"Concluir e abrir próximo capítulo →":"Concluir e voltar à biblioteca"}</button>
 </>}
 </div>
}

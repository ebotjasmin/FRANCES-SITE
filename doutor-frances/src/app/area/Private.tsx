"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import Book,{api} from "../area-do-aluno/Book";

export default function Private(){
 const [token,remember]=useState("");
 const [backup,saveBackup]=useState("");
 const [code,setCode]=useState("");
 const [replace,setReplace]=useState(false);
 const [name,identify]=useState("");
 const [courses,setCourses]=useState<Record<string,string>>({});
 const [course,choose]=useState("");
 function load(data:{name:string;items:{id:string;titulo:string}[]}){
   setCourses(Object.fromEntries(data.items.map(c=>[c.id,c.titulo])));
   choose(data.items[0]?.id||"");
   identify(data.name);
 }
 const [busy,lock]=useState(true);
 const [error,fail]=useState("");
 useEffect(()=>{
   let active=true;
   const link=new URLSearchParams(location.hash.slice(1)).get("ativar");
   if(link){
     remember(link);
     lock(false);
     return;
   }
   api("home").then(data=>{if(active)load(data)})
     .catch(e=>{if(active)fail(e.message)})
     .finally(()=>{if(active)lock(false)});
   return ()=>{active=false};
 },[]);
 async function submit(recover=false){
   lock(true);fail("");
   try{
     if(name){await api("logout");identify("");saveBackup("");setCourses({});choose("");return;}
     if(token||recover){
       const data=await api("activate",recover?
         {token:code.trim().toLowerCase(),name:"Navegador",recovery:"yes",replace:replace?"yes":"no"}:
         {token,name:"Navegador"});
       saveBackup(data.backup);
       setCode("");setReplace(false);
       history.replaceState(history.state,"",location.pathname);
       remember("");
     }
     load(await api("home"));
   }catch(e){fail(e instanceof Error?e.message:"Tente novamente.")}
   finally{lock(false)}
 }
 return <main className="campus-preview">
   {name?<div className="study" style={{display:"block"}}>
     <div className="study-row"><h1>Bonjour, {name} !</h1>
       <button disabled={busy} onClick={()=>submit()}>Sair deste aparelho</button></div>
     {error&&<p role="alert">{error}</p>}
     {backup&&<section aria-label="Código de recuperação">
       <h2>Guarde seu novo código de recuperação</h2>
       <p>Use uma única vez em outro aparelho. Este código substitui o anterior. Guarde-o em local seguro antes de fechar a página.</p>
       <input aria-label="Código de recuperação" readOnly value={backup} onFocus={e=>e.target.select()} style={{width:"100%",maxWidth:400,padding:10}}/>
       <button onClick={()=>saveBackup("")}>Já guardei</button>
     </section>}
     <div className="study-row">{Object.entries(courses).map(([id,label])=><button key={id} aria-pressed={course===id} onClick={()=>choose(id)}>{label}</button>)}</div>
     {course?<Book home remote key={course} course={course} bookTitle={courses[course]}/>:<p>Nenhuma formação disponível.</p>}
   </div>:<div className="campus-frame">
   <div className="campus-photo"><span>Doutor Francês</span><strong>Français<br/><i>no Bolso</i></strong><span>A1 — C2</span></div>
   <section className="campus-panel">
     <small>Área do aluno</small><h1>Minha biblioteca</h1>
     {error&&<p role="alert">{error}</p>}
     {token&&<p>Ative seu acesso neste aparelho. Este link só pode ser usado uma vez.</p>}
     <button className="campus-main" disabled={busy} onClick={()=>submit()}>{busy?"Aguarde…":token?"Ativar meu acesso":"Verificar minha sessão"}</button>
     {!token&&<details>
       <summary>Entrar com código de recuperação</summary>
       <form onSubmit={e=>{e.preventDefault();void submit(true)}}>
         <label>Código de uso único
           <input required autoComplete="off" autoCapitalize="none" spellCheck={false} pattern="[a-fA-F0-9]{32}" maxLength={32}
             value={code} onChange={e=>setCode(e.target.value.trim())} style={{width:"100%",padding:12}}/>
         </label>
         <label><input type="checkbox" checked={replace} onChange={e=>setReplace(e.target.checked)}/> Encerrar todas as sessões anteriores, inclusive no aparelho perdido</label>
         <button className="campus-main" disabled={busy}>Recuperar acesso</button>
       </form>
     </details>}
     {token&&<a href="/area/">Voltar à área do aluno</a>}
     <Link href="/contato/">Solicitar novo link ao professor</Link>
   </section></div>}
 </main>;
}

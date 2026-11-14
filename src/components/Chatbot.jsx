import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {MessageCircle,Minus,Send,X} from 'lucide-react';
import {answerQuestion} from '../data/info.js';
import {productById,money} from '../data/catalog.js';
import {request} from '../utils.js';

const welcome={
 text:'Ciao! Sono l’assistente digitale di Ca’ Lumina. Raccontami cosa cerchi: posso consigliarti forme, colori e collezioni anche in base al tuo budget.',
 role:'assistant'
};
const firstSuggestions=['Cerco un regalo entro 450 €','Vorrei un oggetto blu e minimale','Quale collezione fa per me?'];

function normalizeAnswer(answer,source='local'){
 const products=answer.products||[answer.product].filter(Boolean);
 return {...answer,products,source,role:'assistant'};
}

export function Chatbot(){
 const[open,setOpen]=useState(false);
 const[messages,setMessages]=useState([welcome]);
 const[input,setInput]=useState('');
 const[busy,setBusy]=useState(false);
 const panel=useRef(),inputRef=useRef(),trigger=useRef(),bottom=useRef();

 useEffect(()=>{const handleOpen=event=>{setOpen(true);if(event.detail?.prompt)setInput(event.detail.prompt)};window.addEventListener('calumina:open-chat',handleOpen);return()=>window.removeEventListener('calumina:open-chat',handleOpen)},[]);
 useEffect(()=>{if(open&&!busy)inputRef.current?.focus()},[open,busy]);
 useEffect(()=>{if(open)bottom.current?.scrollIntoView({block:'nearest'})},[messages,open,busy]);

 const close=()=>{setOpen(false);trigger.current?.focus()};
 const send=async raw=>{
  const q=raw.trim().slice(0,500);if(!q||busy)return;
  const history=messages.slice(-8).map(message=>({role:message.role,content:message.text}));
  setMessages(old=>[...old,{text:q,role:'user'}]);setInput('');setBusy(true);
  try{
   const answer=await request('/api/assistant',{method:'POST',body:JSON.stringify({message:q,history})});
   setMessages(old=>[...old,normalizeAnswer(answer,'gemini')]);
  }catch{
   setMessages(old=>[...old,normalizeAnswer(answerQuestion(q))]);
  }finally{setBusy(false)}
 };

 const lastAnswer=[...messages].reverse().find(message=>message.role==='assistant');
 return <>
  <button ref={trigger} className="chat-launcher" aria-label="Apri Assistente Ca’ Lumina" aria-expanded={open} aria-controls="chat-panel" onClick={()=>open?close():setOpen(true)}>
   {open?<X size={21}/>:<MessageCircle size={21}/>}<span>Come possiamo aiutarti?</span>
  </button>
  {open&&<section ref={panel} id="chat-panel" className="chat-panel" role="dialog" aria-label="Assistente Ca’ Lumina" onKeyDown={e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const focus=[...panel.current.querySelectorAll('button:not(:disabled),a,input:not(:disabled)')];if(e.shiftKey&&document.activeElement===focus[0]){e.preventDefault();focus.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===focus.at(-1)){e.preventDefault();focus[0]?.focus()}}}}>
   <div className="chat-heading"><MessageCircle size={23}/><strong>Assistente Ca’ Lumina</strong><button className="icon-button" onClick={close} aria-label="Chiudi assistente"><Minus size={21}/></button></div>
   <div className="chat-messages" role="log" aria-live="polite" aria-busy={busy}>
    {messages.map((message,index)=><div key={index} className={'chat-message '+message.role}>
     <p>{message.text}</p>
     {message.link&&<Link to={message.link} onClick={close}>{message.label} →</Link>}
     {message.products?.length>0&&<div className="chat-products">{message.products.map(id=>productById[id]&&<Link className="chat-product" key={id} to={'/prodotto/'+id} onClick={close}><img src={productById[id].image} alt=""/><span>{productById[id].name}<small>{money(productById[id].price)}</small></span><span>→</span></Link>)}</div>}
     {message.suggestions?.length>0&&<div className="chat-followups">{message.suggestions.map(suggestion=><button key={suggestion} disabled={busy} onClick={()=>send(suggestion)}>{suggestion}</button>)}</div>}
    </div>)}
    {messages.length===1&&<div className="suggestions">{firstSuggestions.map(q=><button key={q} disabled={busy} onClick={()=>send(q)}>{q}</button>)}</div>}
    {busy&&<div className="chat-message assistant chat-loading"><span/><span/><span/><em>Sto cercando nel catalogo…</em></div>}
    <span ref={bottom}/>
   </div>
   <form className="chat-input" onSubmit={e=>{e.preventDefault();send(input)}}><input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} maxLength={500} disabled={busy} placeholder={busy?'Attendi la risposta…':'Scrivi un messaggio…'} aria-label="Messaggio all’assistente"/><button className="icon-button" aria-label="Invia messaggio" disabled={busy||!input.trim()}><Send size={19}/></button></form>
   <small className="chat-caption">{busy?'L’assistente sta rispondendo…':lastAnswer?.source==='gemini'?'Assistente AI attivo · non inserire dati personali':'Risposta locale di riserva · non inserire dati personali'}</small>
  </section>}
 </>;
}

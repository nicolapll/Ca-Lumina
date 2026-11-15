import {useRef,useState} from 'react';
import {ArrowRight,CheckCircle2,MapPin} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Breadcrumb,Photo} from '../components/UI.jsx';
import {request} from '../utils.js';

const EMPTY_FORM={name:'',email:'',message:'',website:''};

export function Contact(){
 const[data,setData]=useState(EMPTY_FORM),[errors,setErrors]=useState({}),[state,setState]=useState('idle'),[error,setError]=useState('');
 const id=useRef(crypto.randomUUID());
 const change=(key,value)=>{setData(current=>({...current,[key]:value}));setErrors(current=>({...current,[key]:''}));setError('');id.current=crypto.randomUUID()};

 async function submit(event){
  event.preventDefault();
  if(state==='sending'||state==='sent')return;
  const next={};
  if(!data.name.trim())next.name='Inserisci il tuo nome.';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))next.email='Inserisci un indirizzo email valido.';
  setErrors(next);
  if(Object.keys(next).length){document.getElementById(Object.keys(next)[0])?.focus();return}
  setState('sending');
  setError('');
  try{
   await request('/api/contact',{method:'POST',body:JSON.stringify({...data,requestId:id.current})});
   setState('sent');
  }catch(err){
   setError(err.message);
   setErrors(err.fields||{});
   setState('idle');
  }
 }

 const reset=()=>{setState('idle');setData(EMPTY_FORM);setErrors({});setError('');id.current=crypto.randomUUID()};

 return <main className="container page contact-page contact-v2">
  <Breadcrumb items={[{label:'Contatti'}]}/>
  <header className="contact-masthead">
   <div>
    <p className="contact-kicker">Ca’ Lumina · Murano</p>
    <h1>Una domanda<br/>può accendere<br/>una forma.</h1>
   </div>
   <p className="contact-lead">Raccontaci un colore, uno spazio o l’occasione che hai in mente. Ti aiutiamo a esplorare le creazioni Ca’ Lumina.</p>
  </header>

  <section className="contact-editorial-grid" aria-label="Contatti Ca’ Lumina">
   <article className="contact-story">
    <figure className="contact-visual">
     <Photo src="/assets/hero-portrait.webp" alt="Vaso ambrato affacciato sulla laguna di Murano, immagine generata" width="1000" height="1600" eager/>
     <figcaption><MapPin size={15} aria-hidden="true"/>Murano, Venezia</figcaption>
    </figure>
    <div className="contact-story-copy">
     <p className="contact-kicker">L’atelier immaginario</p>
     <h2>Tra luce, acqua<br/>e materia.</h2>
     <p>Ca’ Lumina nasce come racconto contemporaneo del vetro: un luogo digitale in cui tradizione, ricerca e desiderio si incontrano.</p>
     <dl className="contact-facts">
      <div><dt>01</dt><dd>Progetto accademico JEVE</dd></div>
      <div><dt>02</dt><dd>Esperienza e acquisti dimostrativi</dd></div>
     </dl>
    </div>
   </article>

   <div className="contact-form-panel">
    {state==='sent'?<div className="form-success" role="status">
     <CheckCircle2 size={38}/>
     <p className="contact-kicker">Messaggio ricevuto</p>
     <h2>Grazie per averci scritto.</h2>
     <p>Il servizio di recapito ha accettato il tuo messaggio. Puoi continuare a esplorare le collezioni oppure inviarne uno nuovo.</p>
     <button className="button secondary" onClick={reset}>Scrivi un nuovo messaggio</button>
    </div>:<form onSubmit={submit} noValidate>
     <div className="contact-form-heading">
      <p className="contact-kicker">Parliamo di vetro</p>
      <h2>Raccontaci la tua idea.</h2>
      <p>Puoi chiederci informazioni su una creazione, un colore o una collezione. Il messaggio è facoltativo: bastano nome ed email per provare il modulo.</p>
     </div>
     <div className="contact-form-grid">
      <div className="contact-field">
       <label htmlFor="name">Nome *</label>
       <input id="name" name="name" autoComplete="name" required maxLength={100} placeholder="Il tuo nome" value={data.name} onChange={event=>change('name',event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name?'name-error':undefined}/>
       {errors.name&&<p id="name-error" className="field-error">{errors.name}</p>}
      </div>
      <div className="contact-field">
       <label htmlFor="email">Email *</label>
       <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="nome@email.it" value={data.email} onChange={event=>change('email',event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email?'email-error':undefined}/>
       {errors.email&&<p id="email-error" className="field-error">{errors.email}</p>}
      </div>
     </div>
     <div className="contact-field contact-message-field">
      <label htmlFor="message">Il tuo messaggio <span>(facoltativo)</span></label>
      <textarea id="message" name="message" rows="6" maxLength={4000} placeholder="Una creazione, una stanza, un’occasione…" value={data.message} onChange={event=>change('message',event.target.value)}/>
     </div>
     <div className="honeypot" aria-hidden="true"><label>Sito web<input name="website" tabIndex="-1" autoComplete="off" value={data.website} onChange={event=>change('website',event.target.value)}/></label></div>
     <div className="contact-demo-note"><strong>Progetto dimostrativo</strong><span>Usa dati di fantasia. Non sono previsti appuntamenti o visite a un atelier reale. <Link to="/informazioni">Informazioni sui dati</Link>.</span></div>
     {error&&<p className="error-box" role="alert">{error}</p>}
     <button className="button contact-submit" disabled={state==='sending'}>{state==='sending'?'Invio in corso…':'Invia il messaggio'}<ArrowRight size={18}/></button>
    </form>}
   </div>
  </section>
 </main>
}

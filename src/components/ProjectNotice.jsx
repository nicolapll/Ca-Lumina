import {useEffect,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';

// Avviso unico all'ingresso: il resto del sito è scritto come un negozio vero,
// quindi qui (e nella pagina Informazioni) diciamo chiaramente che è un progetto accademico.
const KEY='calumina-avviso-progetto-v1';

function alreadySeen(){try{return localStorage.getItem(KEY)==='1'}catch{return false}}
function remember(){try{localStorage.setItem(KEY,'1')}catch{/* senza storage l'avviso ricompare: va bene */}}

export function ProjectNotice(){
 const[open,setOpen]=useState(false);
 const button=useRef();
 const {pathname}=useLocation();
 // Sulla pagina Informazioni le stesse cose sono già spiegate per esteso.
 useEffect(()=>{if(!alreadySeen()&&pathname!=='/informazioni')setOpen(true)},[pathname]);
 useEffect(()=>{
  if(!open)return;
  button.current?.focus();
  const onKey=event=>{if(event.key==='Escape')close()};
  document.addEventListener('keydown',onKey);
  document.body.classList.add('notice-open');
  return()=>{document.removeEventListener('keydown',onKey);document.body.classList.remove('notice-open')};
 },[open]);
 function close(){remember();setOpen(false)}
 if(!open)return null;
 return <div className="project-notice" role="presentation">
  <div className="project-notice-panel" role="dialog" aria-modal="true" aria-labelledby="project-notice-title" aria-describedby="project-notice-text">
   <p className="lv-label">Prima di entrare</p>
   <h2 id="project-notice-title">Un progetto accademico</h2>
   <div id="project-notice-text">
    <p>Questo sito è stato realizzato per la <strong>JEVE Fall Recruitment 2026</strong>. La vetreria Ca’ Lumina, la famiglia Tezzan e i prodotti sono inventati, e molte immagini dei prodotti sono generate con l’intelligenza artificiale.</p>
    <p>Il carrello e il pagamento funzionano, ma solo in <strong>modalità di prova</strong>: nessun addebito e nessuna spedizione. Per provare usa la carta 4242 4242 4242 4242.</p>
   </div>
   <div className="project-notice-actions">
    <button ref={button} type="button" className="button" onClick={close}>Ho capito, entra</button>
    <Link to="/informazioni" onClick={close}>Maggiori informazioni</Link>
   </div>
  </div>
 </div>;
}

import {Link} from 'react-router-dom';
import {Breadcrumb} from '../components/UI.jsx';
import {info} from '../data/info.js';
import {photoCredits} from '../data/photoCredits.js';

export function Information(){
 return <div className="container page prose">
  <Breadcrumb items={[{label:'Informazioni'}]}/>
  <h1>Informazioni utili</h1>
  <section id="spedizioni"><h2>Spedizioni e resi</h2><p>{info.shipping}</p><p>{info.returns}</p></section>
  <section id="faq">
   <h2>Domande frequenti</h2>
   <details open><summary>Posso effettuare un acquisto reale?</summary><p>No. Questo sito è un progetto dimostrativo. Il checkout accetta esclusivamente pagamenti test. Prezzi, disponibilità, spedizione protetta e resi descrivono uno scenario commerciale e nessun ordine dà luogo a una consegna.</p></details>
   <details><summary>Il certificato è autentico?</summary><p>No. Il certificato disponibile nelle schede prodotto è un fac-simile accademico: mostra come verrebbero raccontati tecnica, materiali e numero del pezzo, ma non autentica un oggetto fisico.</p></details>
   <details><summary>Come funziona il codice BENVENUTO10?</summary><p>È un codice promozionale previsto per il Checkout Stripe in modalità test. Funziona soltanto dopo che il responsabile del progetto lo ha creato nel pannello Stripe test; non genera sconti o pagamenti reali.</p></details>
   <details><summary>Come funziona l’assistente digitale?</summary><p>L’assistente usa esclusivamente le informazioni e i prodotti del catalogo Ca’ Lumina per rispondere e proporre fino a tre creazioni pertinenti. Se il servizio AI non è configurato o non è disponibile, continua a offrire risposte locali essenziali.</p></details>
   <details><summary>Quando posso visitare l’atelier?</summary><p>{info.hours}</p></details>
   <details><summary>Le immagini rappresentano oggetti reali?</summary><p>Le foto dei prodotti sono state generate per questo progetto. Le foto della fornace, dei maestri e di Murano sono foto reali di autori diversi, pubblicate su Wikimedia Commons con licenza libera: i crediti sono elencati qui sotto. Ca’ Lumina è una maison immaginaria, non un’azienda esistente. Nomi, prezzi e dimensioni del catalogo sono dimostrativi.</p></details>
   <details><summary>Come posso contattarvi?</summary><p>{info.contacts}</p><Link to="/contatti">Apri Contatti →</Link></details>
  </section>
  <section><h2>Il progetto</h2><p>Progetto accademico per la task JEVE Fall Recruitment 2026. Ca’ Lumina è una maison immaginaria: il racconto delle origini negli anni Venti e del legame con Murano nasce dal brief; la famiglia Tezzan, le date della sua storia, i tempi di lavorazione, la confezione regalo e il certificato fac-simile fanno parte dell’identità di marca immaginata per il progetto e non descrivono persone o servizi reali. Catalogo, prezzi, disponibilità, dimensioni e testi editoriali sono stati sviluppati per la consegna; le immagini sono generate e il logo è quello fornito.</p></section>
  <section id="crediti-foto"><h2>Crediti fotografici</h2><p>Foto reali usate nel sito, con licenza Creative Commons. Le persone ritratte non sono collegate a Ca’ Lumina.</p><ul>{photoCredits.map(c=><li key={c.url}>{c.use}: <a href={c.url} target="_blank" rel="noreferrer">{c.title}</a>, di {c.author}, licenza {c.license}</li>)}</ul></section>
  <section><h2>Dati e privacy nella dimostrazione</h2><p>Carrello e preferiti vengono salvati nel browser. Solo se accetti i cookie statistici dal banner, il sito usa Google Analytics 4 per misurare in forma aggregata pagine visitate, provenienza delle visite e interazioni con lo shop (creazioni viste, aggiunte al carrello, richieste newsletter e pagamenti di prova); senza consenso lo script di Google non viene caricato. Puoi cambiare scelta in ogni momento da “Preferenze cookie” in fondo alla pagina. Non utilizziamo cookie pubblicitari. Per il checkout è utilizzato un cookie tecnico di sessione, necessario a verificare che la conferma appartenga a chi ha iniziato il pagamento.</p><p>Quando l’assistente AI è configurato, il testo della conversazione recente viene inviato a Google Gemini per generare la risposta. Non inserire nome, email, recapiti, dati di pagamento o altre informazioni personali. Se il servizio non è disponibile, la risposta viene generata localmente senza inviare il messaggio a un modello esterno.</p><p>Se configurato, il modulo contatti e la richiesta newsletter trasmettono a Resend i dati indicati e una notifica al gruppo. La richiesta newsletter non crea automaticamente una mailing list. Durante le prove usa dati di fantasia. Il pagamento test è gestito da Stripe; i dati della carta non transitano attraverso questo sito.</p><p>Questa descrizione tecnica non sostituisce l’informativa del titolare del trattamento: dati del titolare, tempi di conservazione e riferimenti per l’esercizio dei diritti devono essere definiti prima di un utilizzo pubblico con dati reali.</p></section>
 </div>;
}

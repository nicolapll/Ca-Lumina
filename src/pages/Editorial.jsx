import {Link} from 'react-router-dom';
import {Breadcrumb} from '../components/UI.jsx';
import {info} from '../data/info.js';
import {photoCredits} from '../data/photoCredits.js';
import {WELCOME_PROMOTION_CODE} from '../data/commerce.js';

// Pagina Informazioni: il resto del sito è scritto come un negozio vero, qui (e nell'avviso
// d'ingresso) spieghiamo con chiarezza che cosa è reale e che cosa no.
const chapters=[['spedizioni','Spedizioni e resi'],['faq','Domande frequenti'],['progetto','Il progetto'],['privacy','Dati e privacy'],['crediti-foto','Crediti foto']];

export function Information(){
 return <div className="container page lv-info">
  <Breadcrumb items={[{label:'Informazioni'}]}/>
  <header className="lv-head"><p className="lv-label">Informazioni</p><h1>Tutto quello che c’è da sapere</h1><p className="lv-info-intro">Spedizioni, domande frequenti e come è nato questo sito.</p></header>
  <nav className="lv-subnav lv-info-subnav" aria-label="Sezioni della pagina">{chapters.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>

  <div className="lv-info-body">
   <section id="spedizioni"><h2>Spedizioni e resi</h2><p>{info.shipping}</p><p>{info.returns}</p><p>La spedizione è gratuita per ordini da 500 €; sotto questa soglia costa 18 €.</p></section>

   <section id="faq">
    <h2>Domande frequenti</h2>
    <details open><summary>Posso fare un acquisto vero?</summary><p>No. Il carrello e il pagamento funzionano davvero, ma Stripe è in modalità di prova: nessun addebito e nessuna spedizione. Per provare usa la carta 4242 4242 4242 4242, una scadenza futura e un CVC qualsiasi.</p></details>
    <details><summary>Come funziona il codice {WELCOME_PROMOTION_CODE}?</summary><p>Inseriscilo nella pagina di pagamento di Stripe: applica uno sconto del 10% sull’ordine di prova. Lo ricevi anche iscrivendoti alla newsletter.</p></details>
    <details><summary>Il certificato è autentico?</summary><p>No. Il certificato che trovi nelle schede prodotto è un esempio grafico: mostra come verrebbero indicati maestro, tecnica e numero del pezzo, ma non si riferisce a un oggetto reale.</p></details>
    <details><summary>Come funziona l’assistente in chat?</summary><p>L’assistente usa l’intelligenza artificiale Gemini di Google. Per prodotti, prezzi e spedizioni si basa solo sul catalogo del sito; sul vetro in generale (storia, tecniche, cura) risponde con conoscenze generali e rimanda agli articoli del Journal. Se il servizio non è disponibile, risponde con messaggi preparati in anticipo.</p></details>
    <details><summary>Posso visitare la fornace?</summary><p>{info.hours}</p></details>
    <details><summary>Le immagini sono reali?</summary><p>Le foto dei prodotti sono generate con l’intelligenza artificiale per questo progetto. Le foto della fornace, dei maestri al lavoro e di Murano sono foto reali, pubblicate su Wikimedia Commons con licenza libera: autori e licenze sono elencati in fondo a questa pagina.</p></details>
    <details><summary>Come posso contattarvi?</summary><p>{info.contacts}</p><Link to="/contatti">Apri la pagina Contatti →</Link></details>
   </section>

   <section id="progetto">
    <h2>Il progetto</h2>
    <p>Questo sito è un progetto accademico realizzato per la <strong>JEVE Fall Recruitment 2026</strong>. Il brief chiedeva un e-commerce per “Vetreria Ca’ Lumina”, storica maison di vetro artistico di Murano, con il logo fornito e il sito di Lasvit come riferimento estetico.</p>
    <p>Tutto ciò che descrive l’azienda è inventato: la famiglia Tezzan e la sua storia dal 1924, i maestri della fornace e le loro frasi, le firme degli articoli del Journal, i prodotti con prezzi, misure e disponibilità, la confezione regalo e il certificato. Non descrivono persone, aziende o servizi reali.</p>
    <p>Sono reali e funzionanti invece il carrello, il pagamento in modalità di prova con Stripe, il modulo contatti e la newsletter (che inviano un’email al gruppo di lavoro), l’assistente in chat e la misurazione delle visite con Google Analytics, solo se accetti i cookie statistici.</p>
   </section>

   <section id="privacy">
    <h2>Dati e privacy</h2>
    <p>Carrello e preferiti vengono salvati nel tuo browser. Solo se accetti i cookie statistici dal banner, il sito usa Google Analytics 4 per misurare in forma aggregata pagine visitate, provenienza delle visite e interazioni con lo shop (prodotti visti, aggiunte al carrello, iscrizioni alla newsletter e pagamenti di prova); senza consenso lo script di Google non viene caricato. Puoi cambiare scelta in ogni momento da “Preferenze cookie” in fondo alla pagina. Non usiamo cookie pubblicitari. Per il checkout è usato un cookie tecnico di sessione, necessario a verificare che la conferma appartenga a chi ha iniziato il pagamento.</p>
    <p>Quando scrivi all’assistente, il testo della conversazione recente viene inviato a Google Gemini per generare la risposta: non inserire nome, email, recapiti, dati di pagamento o altre informazioni personali.</p>
    <p>Il modulo contatti e l’iscrizione alla newsletter inviano tramite Resend i dati che inserisci al gruppo di lavoro del progetto, solo per rispondere; l’iscrizione non crea una vera lista di invio. Il pagamento è gestito da Stripe: i dati della carta non passano da questo sito.</p>
    <p>Questa descrizione tecnica non sostituisce un’informativa completa del titolare del trattamento, che andrebbe definita prima di un uso commerciale con dati reali.</p>
   </section>

   <section id="crediti-foto">
    <h2>Crediti fotografici</h2>
    <p>Foto reali usate nel sito, con licenza Creative Commons. Le persone ritratte non sono collegate a Ca’ Lumina. Nella pagina Chi siamo le foto sono mostrate in bianco e nero.</p>
    <ul>{photoCredits.map(c=><li key={c.url}>{c.use}: <a href={c.url} target="_blank" rel="noreferrer">{c.title}</a>, di {c.author}, licenza {c.license}</li>)}</ul>
   </section>
  </div>
 </div>;
}

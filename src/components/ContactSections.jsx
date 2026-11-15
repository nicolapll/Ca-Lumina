import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productById } from '../data/catalog.js';
import {
  contactHelpCards,
  contactInspirationIds,
  contactProcessSteps,
} from '../data/contact.js';
import { ButtonLink, Photo } from './UI.jsx';

function openAssistant() {
  window.dispatchEvent(
    new CustomEvent('calumina:open-chat', { detail: { prompt: '' } }),
  );
}

export function ContactHero() {
  return (
    <header className="contatti-hero" data-reveal>
      <div className="contatti-hero-copy">
        <p className="eyebrow">CA’ LUMINA · MURANO</p>
        <h1>
          Una domanda
          <br />
          può accendere
          <br />
          una forma.
        </h1>
        <p className="contatti-lead">
          Raccontaci un colore, uno spazio o l’occasione che hai in mente. Ti
          aiutiamo a esplorare le creazioni Ca’ Lumina.
        </p>
        <p className="contatti-lead">
          Puoi provare il modulo con dati di fantasia per chiedere informazioni
          sul catalogo oppure simulare il brief di un concept personalizzato,
          dalla prima bozza al modello tridimensionale.
        </p>
        <div className="contatti-hero-actions">
          <a className="button" href="#scrivici">
            Scrivici <ArrowRight size={17} />
          </a>
          <a className="button secondary" href="#creazione-personalizzata">
            Come funziona il concept
          </a>
        </div>
      </div>
      <figure className="contatti-hero-figure">
        <div className="contatti-frame">
          <Photo
            src="/assets/hero-portrait.webp"
            alt="Vaso ambrato affacciato sulla laguna di Murano, immagine generata"
            width="1000"
            height="1600"
            className="contatti-hero-img"
            eager
          />
        </div>
        <figcaption className="contatti-caption">
          <MapPin size={15} aria-hidden="true" />
          Murano, Venezia · Immagine illustrativa
        </figcaption>
      </figure>
    </header>
  );
}

export function ContactAtelier() {
  return (
    <section className="contatti-atelier" aria-labelledby="ct-atelier-title">
      <figure className="contatti-atelier-figure" data-reveal>
        <div className="contatti-frame">
          <Photo
            src="/assets/fornace.webp"
            alt="Il gesto della lavorazione del vetro in fornace, rappresentazione generata"
            width="1200"
            height="1500"
            className="contatti-atelier-img"
          />
        </div>
        <figcaption className="contatti-caption">
          Il gesto e la materia · Rappresentazione illustrativa
        </figcaption>
      </figure>
      <div className="contatti-atelier-copy" data-reveal>
        <p className="eyebrow">L’ATELIER IMMAGINARIO</p>
        <h2 id="ct-atelier-title">
          Tra luce, acqua
          <br />e materia.
        </h2>
        <p>
          Ca’ Lumina nasce come racconto contemporaneo del vetro: un luogo
          digitale in cui tradizione, ricerca e desiderio si incontrano.
        </p>
        <p>
          Nel racconto del progetto, ogni messaggio apre un dialogo tra chi
          immagina l’oggetto, chi lo disegna e chi conosce la materia. Il modulo
          permette di provare questo percorso senza promettere un servizio reale.
        </p>
        <dl className="contatti-facts">
          <div><dt>01</dt><dd>Scoperta della maison immaginaria</dd></div>
          <div><dt>02</dt><dd>Esplorazione del catalogo dimostrativo</dd></div>
          <div><dt>03</dt><dd>Brief e modello 3D descritti a scopo illustrativo</dd></div>
        </dl>
      </div>
    </section>
  );
}

function HelpAction({ action }) {
  if (action.type === 'anchor') {
    return (
      <a className="contatti-line-link" href={action.href}>
        {action.label} <ArrowRight size={17} />
      </a>
    );
  }

  return (
    <button type="button" className="contatti-line-link" onClick={openAssistant}>
      {action.label} <MessageCircle size={17} />
    </button>
  );
}

export function ContactHelp() {
  return (
    <section className="contatti-help" aria-labelledby="ct-help-title">
      <div className="contatti-section-head" data-reveal>
        <div>
          <p className="eyebrow">TRE MODI DI COMINCIARE</p>
          <h2 id="ct-help-title">Come possiamo aiutarti</h2>
        </div>
        <p>
          Una curiosità, un’idea, un progetto:
          <br />
          scegli il punto di partenza più vicino a te.
        </p>
      </div>
      <div className="contatti-help-grid">
        {contactHelpCards.map((card) => (
          <article className="contatti-help-card" key={card.number} data-reveal>
            <div className="contatti-frame">
              <Photo
                src={card.image}
                alt={card.alt}
                width="800"
                height="1000"
                className="contatti-help-img"
              />
            </div>
            <span className="contatti-help-number" aria-hidden="true">
              {card.number}
            </span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
            <HelpAction action={card.action} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactProcess() {
  return (
    <section
      className="contatti-process"
      id="creazione-personalizzata"
      aria-labelledby="ct-process-title"
    >
      <div className="contatti-process-inner">
        <div className="contatti-process-head" data-reveal>
          <p className="eyebrow">SIMULAZIONE SU MISURA</p>
          <h2 id="ct-process-title">
            Come nasce un
            <br />
            concept personalizzato
          </h2>
          <p>
            Questa simulazione racconta come un desiderio potrebbe diventare
            concept, disegno e materia. Le tappe illustrano il processo senza
            offrire produzione, appuntamenti o consegne reali.
          </p>
        </div>
        <div className="contatti-process-layout">
          <figure className="contatti-process-figure" data-reveal>
            <div className="contatti-frame">
              <Photo
                src="/assets/rio.webp"
                alt="Lampada Rio, immagine illustrativa"
                width="1000"
                height="1000"
                className="contatti-process-img"
              />
            </div>
            <figcaption className="contatti-caption">
              Dal disegno all’oggetto · Immagine illustrativa
            </figcaption>
          </figure>
          <ol
            className="contatti-steps"
            aria-label="Fasi simulate del concept personalizzato"
          >
            {contactProcessSteps.map((item) => (
              <li className="contatti-step" key={item.step} data-reveal>
                <span className="contatti-step-num" aria-hidden="true">
                  {item.step}
                </span>
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="contatti-process-note">
          Il brief personalizzato, la stima e il modello 3D appartengono al
          racconto accademico: nessuna creazione viene realmente prodotta,
          venduta o consegnata.
        </p>
      </div>
    </section>
  );
}

function ContactInspirationGrid() {
  const products = contactInspirationIds.map((id) => productById[id]).filter(Boolean);

  return (
    <section className="contatti-inspire" aria-labelledby="ct-inspire-title">
      <div className="contatti-section-head" data-reveal>
        <div>
          <p className="eyebrow">PER ISPIRARTI</p>
          <h2 id="ct-inspire-title">Da dove partire</h2>
        </div>
        <Link className="contatti-line-link" to="/shop">
          Vai allo shop <ArrowRight size={17} />
        </Link>
      </div>
      <div className="contatti-inspire-grid">
        {products.map((product) => (
          <Link
            className="contatti-inspire-card"
            key={product.id}
            to={`/prodotto/${product.id}`}
            aria-label={`Scopri ${product.name}`}
            data-reveal
          >
            <div className="contatti-frame">
              <Photo
                src={product.image}
                alt={`${product.name}, immagine illustrativa`}
                width="800"
                height="800"
                className="contatti-inspire-img"
              />
            </div>
            <small>{product.collection.toUpperCase()}</small>
            <strong>{product.name}</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ContactInspiration() {
  return (
    <>
      <ContactInspirationGrid />
      <section className="contatti-final" aria-labelledby="ct-final-title" data-reveal>
        <p className="eyebrow">TROVA LA TUA FORMA DI LUCE</p>
        <h2 id="ct-final-title">
          Una creazione può cambiare
          <br />
          il modo in cui abiti uno spazio.
        </h2>
        <div className="contatti-final-actions">
          <ButtonLink to="/shop">Esplora lo shop</ButtonLink>
          <button type="button" className="contatti-line-link" onClick={openAssistant}>
            Chiedi all’assistente <MessageCircle size={17} />
          </button>
        </div>
      </section>
    </>
  );
}

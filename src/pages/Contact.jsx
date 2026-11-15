import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb, ButtonLink, Photo } from '../components/UI.jsx';
import { productById } from '../data/catalog.js';
import { request } from '../utils.js';
import '../contatti.css';

/* ─── Dati del form ─────────────────────────────────────────────────────── */

const EMPTY_FORM = {
  name: '',
  email: '',
  topic: '', // '' | 'info' | 'custom'  (facoltativo)
  meeting: '', // '' | 'inperson' | 'video'  (facoltativo, solo se topic === 'custom')
  message: '',
  website: '', // honeypot anti-spam: deve restare vuoto
};

/* ─── Hook: comparsa allo scroll ────────────────────────────────────────── */

function useReveal(scope) {
  useEffect(() => {
    const elements = [...document.querySelectorAll(scope + ' [data-reveal]')];
    if (!elements.length) return;
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6%' }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [scope]);
}

/* Apre l'assistente del sito (stesso evento usato nella Home) */
function openConcierge(prompt = '') {
  window.dispatchEvent(new CustomEvent('calumina:open-chat', { detail: { prompt } }));
}

/* ─── Dati dei contenuti ────────────────────────────────────────────────── */

const helpCards = [
  {
    number: '01',
    title: 'Informazioni sulle creazioni',
    text: 'Colori, materiali, misure, collezioni: se stai cercando una creazione già nel catalogo e vuoi capire quale fa per te, scrivici e ti aiutiamo a orientarti.',
    image: '/assets/laguna.webp',
    alt: 'Coppa Laguna in vetro azzurro e blu, immagine illustrativa',
    action: { type: 'anchor', href: '#scrivici', label: 'Scrivici' },
  },
  {
    number: '02',
    title: 'Una creazione personalizzata',
    text: 'Hai in mente un oggetto che ancora non esiste? Dalla bozza a mano al modello 3D, progettiamo insieme una creazione pensata attorno ai tuoi spazi e ai tuoi colori.',
    image: '/assets/soffio.webp',
    alt: 'Scultura Soffio, vetro trasparente con un nastro blu, immagine illustrativa',
    action: { type: 'anchor', href: '#creazione-personalizzata', label: 'Come funziona' },
  },
  {
    number: '03',
    title: 'Un primo dialogo veloce',
    text: 'Preferisci cominciare da una domanda semplice? L’assistente del catalogo risponde su prodotti, materiali e collezioni, a qualsiasi ora.',
    image: '/assets/millefiori.webp',
    alt: 'Vaso Millefiori con motivi multicolore, immagine illustrativa',
    action: { type: 'chat', label: 'Parla con l’assistente' },
  },
];

const steps = [
  {
    step: '01',
    label: 'Primo contatto',
    text: 'Compili il modulo qui sotto scegliendo “Creazione personalizzata” e ci racconti l’idea: un colore, uno spazio, un’occasione, magari un oggetto del catalogo da reinterpretare. Non servono disegni né misure precise: bastano poche righe.',
  },
  {
    step: '02',
    label: 'Primo dialogo',
    text: 'Ti rispondiamo per approfondire la richiesta. Se lo desideri, il confronto può avvenire dal vivo in sede oppure in videochiamata online: è una preferenza facoltativa che puoi indicare nel modulo.',
  },
  {
    step: '03',
    label: 'Bozza a mano in 2D',
    text: 'Un designer traccia a mano una o più bozze: la silhouette, le proporzioni, i possibili passaggi di colore. Il disegno non è ancora il progetto, ma la base per un confronto concreto su ciò che l’oggetto può diventare.',
  },
  {
    step: '04',
    label: 'Modello 3D del progetto',
    text: 'La bozza scelta diventa un modello grafico tridimensionale. Puoi osservarlo da più lati, valutare forma e proporzioni dell’oggetto e chiedere modifiche prima che entri in fornace. Le revisioni proseguono finché il progetto non ti convince.',
  },
  {
    step: '05',
    label: 'Preventivo dettagliato',
    text: 'Con il modello approvato prepariamo un preventivo che indica materiali, dimensioni, tempi di lavorazione e costo complessivo, così sai in anticipo che cosa stai scegliendo.',
  },
  {
    step: '06',
    label: 'Conferma e acquisto',
    text: 'Se il preventivo ti convince, confermi il progetto e procedi all’acquisto. In questa dimostrazione i pagamenti sono esclusivamente di prova e nessun ordine dà luogo a una produzione reale.',
  },
  {
    step: '07',
    label: 'Realizzazione in fornace',
    text: 'I maestri vetrai traducono il progetto in materia: calore, soffio e gesto costruiscono la forma pezzo per pezzo. Ogni oggetto è unico e può riservare piccole sorprese di colore e trasparenza.',
  },
  {
    step: '08',
    label: 'Controllo, consegna e cura',
    text: 'Dopo il raffreddamento lento, il pezzo viene rifinito, controllato e imballato con attenzione. Lo ricevi insieme ai consigli per la sua cura: dove collocarlo, come pulirlo, come farlo dialogare con la luce.',
  },
];

const inspiration = ['ondina', 'giardino', 'zaffiro']
  .map(id => productById[id])
  .filter(Boolean);

/* ─── Componente principale ─────────────────────────────────────────────── */

export function Contact() {
  const [data, setData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const requestId = useRef(crypto.randomUUID());

  useReveal('.contatti-page');

  const change = (key, value) => {
    setData(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: '' }));
    setError('');
    requestId.current = crypto.randomUUID();
  };

  /* Se la richiesta non è più "personalizzata", la preferenza di incontro
     sparisce dal form e il suo valore viene azzerato. */
  const changeTopic = value => {
    setData(current => ({
      ...current,
      topic: value,
      meeting: value === 'custom' ? current.meeting : '',
    }));
    setErrors(current => ({ ...current, topic: '', meeting: '' }));
    setError('');
    requestId.current = crypto.randomUUID();
  };

  async function submit(event) {
    event.preventDefault();
    if (state === 'sending' || state === 'sent') return;
    const next = {};
    if (!data.name.trim()) next.name = 'Inserisci il tuo nome.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      next.email = 'Inserisci un indirizzo email valido.';
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    setState('sending');
    setError('');
    try {
      await request('/api/contact', {
        method: 'POST',
        body: JSON.stringify({ ...data, requestId: requestId.current }),
      });
      setState('sent');
    } catch (err) {
      setError(err.message);
      setErrors(err.fields || {});
      setState('idle');
    }
  }

  const reset = () => {
    setState('idle');
    setData(EMPTY_FORM);
    setErrors({});
    setError('');
    requestId.current = crypto.randomUUID();
  };

  return (
    <div className="container page contatti-page">
      <Breadcrumb items={[{ label: 'Contatti' }]} />

      {/* 1 · Apertura */}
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
            Puoi scriverci per ricevere maggiori informazioni su una collezione,
            un materiale o un colore, oppure per immaginare insieme un oggetto in
            vetro nato apposta per te, dalla prima bozza al modello
            tridimensionale.
          </p>
          <div className="contatti-hero-actions">
            <a className="button" href="#scrivici">
              Scrivici
              <ArrowRight size={17} />
            </a>
            <a className="button secondary" href="#creazione-personalizzata">
              Come funziona la creazione personalizzata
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

      {/* 2 · L'atelier immaginario */}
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
          <p className="eyebrow">L’ATELIER VENEZIANO</p>
          <h2 id="ct-atelier-title">
            Tra luce, acqua
            <br />e materia.
          </h2>
          <p>
            Ca’ Lumina nasce come racconto contemporaneo del vetro: un luogo
            digitale in cui tradizione, ricerca e desiderio si incontrano.
          </p>
          <p>
            Dietro ogni messaggio c’è un piccolo gruppo di persone che si occupa
            di accogliere le domande, accompagnare le scelte e tenere insieme il
            lavoro dei designer e quello dei maestri vetrai. Scrivere a Ca’
            Lumina significa aprire una conversazione, non compilare una pratica.
          </p>
          <dl className="contatti-facts">
            <div>
              <dt>01</dt>
              <dd>Scoperta della bottega</dd>
            </div>
            <div>
              <dt>02</dt>
              <dd>Osservazione e acquisti</dd>
            </div>
            <div>
              <dt>03</dt>
              <dd>Preventivo e modello 3D descritti a scopo illustrativo</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3 · Come possiamo aiutarti */}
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
          {helpCards.map(card => (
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
              {card.action.type === 'anchor' ? (
                <a className="contatti-line-link" href={card.action.href}>
                  {card.action.label}
                  <ArrowRight size={17} />
                </a>
              ) : (
                <button
                  type="button"
                  className="contatti-line-link"
                  onClick={() => openConcierge()}
                >
                  {card.action.label}
                  <MessageCircle size={17} />
                </button>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 4 · Creazione personalizzata, passo per passo */}
      <section
        className="contatti-process"
        id="creazione-personalizzata"
        aria-labelledby="ct-process-title"
      >
        <div className="contatti-process-inner">
          <div className="contatti-process-head" data-reveal>
            <p className="eyebrow">SU MISURA</p>
            <h2 id="ct-process-title">
              Come nasce una
              <br />
              creazione personalizzata
            </h2>
            <p>
              Dal primo messaggio all’oggetto finito, il percorso è condiviso:
              tu racconti il desiderio, i designer lo disegnano, i maestri
              vetrai lo trasformano in materia. Ecco le tappe, una dopo l’altra.
            </p>
          </div>
          <div className="contatti-process-layout">
            <figure className="contatti-process-figure" data-reveal>
              <div className="contatti-frame">
                <Photo
                  src="/assets/rio.webp"
                  alt="Lampada Rio: una calotta in vetro ambrato su base essenziale, immagine illustrativa"
                  width="1000"
                  height="1000"
                  className="contatti-process-img"
                />
              </div>
              <figcaption className="contatti-caption">
                Dal disegno all’oggetto · Immagine illustrativa
              </figcaption>
            </figure>
            <ol className="contatti-steps" aria-label="Fasi della creazione personalizzata">
              {steps.map(s => (
                <li className="contatti-step" key={s.step} data-reveal>
                  <span className="contatti-step-num" aria-hidden="true">
                    {s.step}
                  </span>
                  <div>
                    <h3>{s.label}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="contatti-process-note">
            Il servizio di creazione personalizzata, il preventivo e il modello 3D
            sono descritti nell’ambito di questo progetto dimostrativo: nessuna
            creazione viene realmente prodotta o consegnata.
          </p>
        </div>
      </section>

      {/* 5 · Modulo */}
      <section className="contatti-form-section" id="scrivici" aria-labelledby="ct-form-title">
        <div className="contatti-form-aside" data-reveal>
          <figure>
            <div className="contatti-frame">
              <Photo
                src="/assets/marea.webp"
                alt="Coppa Marea in vetro color miele con bordo ondulato, immagine illustrativa"
                width="1000"
                height="800"
                className="contatti-aside-img"
              />
            </div>
            <figcaption className="contatti-caption">
              Coppa Marea · Immagine illustrativa
            </figcaption>
          </figure>
          <p className="eyebrow">COSA SUCCEDE DOPO</p>
          <ul className="contatti-aside-list">
            <li>
              <strong>Leggiamo con attenzione.</strong> Ogni messaggio viene letto
              da una persona, non da un modulo automatico.
            </li>
            <li>
              <strong>Rispondiamo sulla tua email.</strong> Nella risposta trovi i
              prossimi passi, in base a ciò che hai scelto.
            </li>
            <li>
              <strong>Nessun impegno.</strong> Chiedere informazioni o una
              creazione personalizzata non obbliga ad alcun acquisto.
            </li>
          </ul>
        </div>

        <div className="contatti-form-panel" data-reveal>
          {state === 'sent' ? (
            <div className="form-success" role="status">
              <CheckCircle2 size={38} />
              <p className="eyebrow">MESSAGGIO RICEVUTO</p>
              <h2 id="ct-form-title">Grazie per averci scritto.</h2>
              <p>
                Il servizio di recapito ha accettato il tuo messaggio. Puoi
                continuare a esplorare le collezioni oppure inviarne uno nuovo.
              </p>
              <button className="button secondary" onClick={reset}>
                Scrivi un nuovo messaggio
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="contatti-form-heading">
                <p className="eyebrow">PARLIAMO DI VETRO</p>
                <h2 id="ct-form-title">Raccontaci la tua idea.</h2>
                <p>
                  Puoi chiederci informazioni su una creazione, un colore o una
                  collezione, oppure avviare una creazione personalizzata. Bastano
                  nome ed email: il resto è facoltativo.
                </p>
              </div>

              <div className="contatti-field">
                <label htmlFor="name">Nome *</label>
                <input
                  id="name"
                  name="name"
                  className="contatti-input"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="Il tuo nome"
                  value={data.name}
                  onChange={event => change('name', event.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="contatti-field">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="contatti-input"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="nome@email.it"
                  value={data.email}
                  onChange={event => change('email', event.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="field-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="contatti-field">
                <label htmlFor="topic">
                  Di cosa hai bisogno? <span>(facoltativo)</span>
                </label>
                <select
                  id="topic"
                  name="topic"
                  className="contatti-input contatti-select"
                  value={data.topic}
                  onChange={event => changeTopic(event.target.value)}
                  aria-invalid={!!errors.topic}
                  aria-describedby={errors.topic ? 'topic-error' : undefined}
                >
                  <option value="">Scegli un’opzione</option>
                  <option value="info">Desidero maggiori informazioni</option>
                  <option value="custom">Desidero richiedere una creazione personalizzata</option>
                </select>
                {errors.topic && (
                  <p id="topic-error" className="field-error">
                    {errors.topic}
                  </p>
                )}
              </div>

              {/* Compare solo se si sceglie la creazione personalizzata */}
              <div aria-live="polite">
                {data.topic === 'custom' && (
                  <div className="contatti-field contatti-field-reveal">
                    <label htmlFor="meeting">
                      Come preferisci parlarne? <span>(facoltativo)</span>
                    </label>
                    <select
                      id="meeting"
                      name="meeting"
                      className="contatti-input contatti-select"
                      value={data.meeting}
                      onChange={event => change('meeting', event.target.value)}
                      aria-invalid={!!errors.meeting}
                      aria-describedby={errors.meeting ? 'meeting-error' : 'meeting-hint'}
                    >
                      <option value="">Nessuna preferenza</option>
                      <option value="inperson">Dal vivo, in sede</option>
                      <option value="video">In videochiamata online</option>
                    </select>
                    <p id="meeting-hint" className="contatti-hint">
                      Serve solo a orientare il primo dialogo sul progetto.
                    </p>
                    {errors.meeting && (
                      <p id="meeting-error" className="field-error">
                        {errors.meeting}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="contatti-field">
                <label htmlFor="message">
                  Il tuo messaggio <span>(facoltativo)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="contatti-input"
                  rows="6"
                  maxLength={4000}
                  placeholder="Una creazione, una stanza, un’occasione…"
                  value={data.message}
                  onChange={event => change('message', event.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="honeypot" aria-hidden="true">
                <label>
                  Sito web
                  <input
                    name="website"
                    tabIndex="-1"
                    autoComplete="off"
                    value={data.website}
                    onChange={event => change('website', event.target.value)}
                  />
                </label>
              </div>

              <div className="contatti-demo-note">
                <strong>Progetto dimostrativo</strong>
                <span>
                  Usa dati di fantasia. Incontri in sede e videochiamate sono
                  descritti a scopo illustrativo: non sono previsti appuntamenti
                  o visite a un atelier reale.{' '}
                  <Link to="/informazioni">Informazioni sui dati</Link>.
                </span>
              </div>

              {error && (
                <p className="error-box" role="alert">
                  {error}
                </p>
              )}

              <button className="button contatti-submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Invio in corso…' : 'Invia il messaggio'}
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 6 · Per ispirarti */}
      <section className="contatti-inspire" aria-labelledby="ct-inspire-title">
        <div className="contatti-section-head" data-reveal>
          <div>
            <p className="eyebrow">PER ISPIRARTI</p>
            <h2 id="ct-inspire-title">Da dove partire</h2>
          </div>
          <Link className="contatti-line-link" to="/shop">
            Vai allo shop
            <ArrowRight size={17} />
          </Link>
        </div>
        <div className="contatti-inspire-grid">
          {inspiration.map(product => (
            <Link
              className="contatti-inspire-card"
              key={product.id}
              to={'/prodotto/' + product.id}
              aria-label={'Scopri ' + product.name}
              data-reveal
            >
              <div className="contatti-frame">
                <Photo
                  src={product.image}
                  alt={product.name + ', immagine illustrativa'}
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

      {/* 7 · Invito finale */}
      <section className="contatti-final" aria-labelledby="ct-final-title" data-reveal>
        <p className="eyebrow">TROVA LA TUA FORMA DI LUCE</p>
        <h2 id="ct-final-title">
          Una creazione può cambiare
          <br />
          il modo in cui abiti uno spazio.
        </h2>
        <div className="contatti-final-actions">
          <ButtonLink to="/shop">Esplora lo shop</ButtonLink>
          <button
            type="button"
            className="contatti-line-link"
            onClick={() => openConcierge()}
          >
            Chiedi all’assistente
            <MessageCircle size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
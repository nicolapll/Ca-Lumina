import { useEffect } from 'react';
import { Breadcrumb, ButtonLink, Photo, SectionTitle } from '../components/UI.jsx';
import { info } from '../data/info.js';
import '../chi-siamo.css';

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
      { threshold: 0.1, rootMargin: '0px 0px -6%' }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [scope]);
}

/* ─── Dati ──────────────────────────────────────────────────────────────── */

const timeline = [
  {
    period: "Anni \u201820",
    image: '/assets/ondina.webp',
    imageAlt: "Vaso ambrato, collezione Classica \u2014 immagine illustrativa",
    text: "L\u2019atelier nasce sull\u2019isola, in uno spazio piccolo affacciato sul canale. I primi pezzi escono dalla fornace come esperimenti: forme semplici, superfici irregolari, luce che entra e si spezza in modi imprevisti.",
  },
  {
    period: "Anni \u201850",
    image: '/assets/canaletto.webp',
    imageAlt: "Vaso Canaletto con filamenti rossi e ambrati \u2014 immagine illustrativa",
    text: "Il dopoguerra porta nuove materie prime e nuovi occhi. I maestri vetrai cominciano a dialogare con il disegno industriale, senza abbandonare il gesto manuale. La tavolozza si allarga: ambra, blu profondo, verde acqua.",
  },
  {
    period: "Anni \u201880",
    image: '/assets/millefiori.webp',
    imageAlt: "Vaso Millefiori con motivi multicolore \u2014 immagine illustrativa",
    text: "L\u2019atelier diventa una piccola maison. Si consolida il metodo: ogni pezzo nasce da un disegno condiviso tra chi progetta e chi lavora il vetro. Nulla viene prodotto in serie; ogni oggetto rimane una variazione sul tema.",
  },
  {
    period: "Anni 2000",
    image: '/assets/soffio.webp',
    imageAlt: "Scultura Soffio in vetro trasparente e blu \u2014 immagine illustrativa",
    text: "Il dialogo con designer esterni porta forme pi\u00f9 essenziali. Il catalogo si riduce, la ricerca si approfondisce. Ca\u2019 Lumina sceglie di fare poche cose, con cura: vasi, coppe, sculture, lampade.",
  },
  {
    period: "Oggi",
    image: '/assets/laguna.webp',
    imageAlt: "Coppa Laguna in vetro azzurro e blu \u2014 immagine illustrativa",
    text: "La maison lavora con un piccolo gruppo di artigiani e collabora con studi di design che condividono l\u2019attenzione alla materia. Ogni stagione porta una selezione nuova, tenuta insieme da un filo comune: la luce che trasforma il vetro.",
  },
];

const process = [
  {
    step: '01',
    label: "Idea e disegno",
    text: "Ogni pezzo comincia su carta. Il designer traccia la forma, studia le proporzioni, indica i colori possibili. Il disegno non \u00e8 un progetto definitivo: \u00e8 una conversazione da aprire.",
  },
  {
    step: '02',
    label: "Confronto con i maestri",
    text: "Il disegno entra in fornace solo dopo un dialogo con i maestri vetrai. Insieme valutano cosa il vetro pu\u00f2 fare e cosa non pu\u00f2: le curve possibili, gli spessori, i passaggi di colore. Il progetto si affina.",
  },
  {
    step: '03',
    label: "Prototipo",
    text: "Il primo pezzo soffiato \u00e8 il banco di prova. Si osserva come la luce attraversa la parete, come il colore cambia con la temperatura del vetro fuso, dove la forma regge e dove cede. Il prototipo guida le correzioni.",
  },
  {
    step: '04',
    label: "Lavorazione in fornace",
    text: "Con il progetto definito, la lavorazione avanza in fornace. Il calore, il soffio e il movimento delle canne costruiscono la forma pezzo per pezzo. Ogni oggetto richiede ore e non ammette interruzioni.",
  },
  {
    step: '05',
    label: "Raffreddamento e rifinitura",
    text: "Il vetro raffredda lentamente per evitare tensioni interne. Poi viene esaminato, tagliato se necessario, levigato e firmato. Solo i pezzi che soddisfano l\u2019occhio critico dei maestri entrano nel catalogo.",
  },
];

/* ─── Componenti locali ──────────────────────────────────────────────────── */

function TimelineItem({ period, text, image, imageAlt, index }) {
  const isEven = index % 2 === 0;
  return (
    <div
      className={
        'chisiamo-tl-item' +
        (isEven ? ' chisiamo-tl-item--left' : ' chisiamo-tl-item--right')
      }
      data-reveal
      role="listitem"
    >
      <div className="chisiamo-tl-visual">
        <Photo src={image} alt={imageAlt} width="600" height="600" className="chisiamo-tl-img" />
      </div>
      <div className="chisiamo-tl-connector" aria-hidden="true">
        <span className="chisiamo-tl-dot" />
      </div>
      <div className="chisiamo-tl-body">
        <p className="chisiamo-tl-period">{period}</p>
        <p>{text}</p>
      </div>
    </div>
  );
}

function ProcessStep({ step, label, text }) {
  return (
    <li className="chisiamo-process-step" data-reveal>
      <span className="chisiamo-process-num" aria-hidden="true">{step}</span>
      <div className="chisiamo-process-content">
        <h3 className="chisiamo-process-label">{label}</h3>
        <p>{text}</p>
      </div>
    </li>
  );
}

/* ─── Componente principale ──────────────────────────────────────────────── */

export function About() {
  useReveal('.chisiamo-page');

  return (
    <div className="container page chisiamo-page">
      <Breadcrumb items={[{ label: 'Chi siamo' }]} />

      {/* 1 · Hero apertura */}
      <header className="chisiamo-hero" data-reveal>
        <div className="chisiamo-hero-copy">
          <p className="eyebrow">LA NOSTRA STORIA</p>
          <h1 className="chisiamo-hero-title">
            La luce prende forma.<br />
            A Murano, dagli anni&nbsp;&#x2018;20.
          </h1>
          <p className="chisiamo-hero-lead">{info.origin}</p>
        </div>
        <div className="chisiamo-hero-visual">
          <Photo
            src="/assets/fornace.webp"
            alt="Lavorazione del vetro in fornace — rappresentazione generata per il progetto"
            width="1200"
            height="900"
            className="chisiamo-hero-img"
            eager
          />
          <span className="chisiamo-hero-caption">
            Il gesto e la materia &#xb7; Rappresentazione illustrativa
          </span>
        </div>
      </header>

      {/* 2 · Bridge manifesto */}
      <section className="chisiamo-bridge" aria-label="Manifesto">
        <div className="chisiamo-bridge-inner" data-reveal>
          <p className="eyebrow">CA&#x2019; LUMINA &middot; MURANO</p>
          <h2 className="chisiamo-bridge-heading">
            La materia non trattiene la luce.<br />
            <em>La lascia diventare racconto.</em>
          </h2>
          <p className="chisiamo-bridge-text">
            Ogni pezzo nasce da un incontro tra il fuoco, le mani di un maestro
            vetraio e la visione di un designer. Il risultato non &egrave; mai identico
            al disegno: la materia porta con s&eacute; una propria intelligenza.
          </p>
        </div>
      </section>

      {/* 3 · Timeline */}
      <section className="chisiamo-timeline-section" aria-labelledby="cs-timeline-title">
        <div className="chisiamo-section-head" data-reveal>
          <SectionTitle id="cs-timeline-title">Una storia di vetro</SectionTitle>
        </div>
        <div className="chisiamo-timeline" role="list">
          {timeline.map((item, i) => (
            <TimelineItem key={item.period} {...item} index={i} />
          ))}
        </div>
      </section>

      {/* 4 · Il processo */}
      <section className="chisiamo-process-section" aria-labelledby="cs-process-title">
        <div className="chisiamo-process-head" data-reveal>
          <SectionTitle id="cs-process-title">
            Dall&#x2019;idea all&#x2019;oggetto
          </SectionTitle>
          <p className="chisiamo-process-lead">
            La collaborazione tra designer e artigiani &egrave; il cuore del metodo
            Ca&#x2019;&nbsp;Lumina. Non esiste un iter fisso: ogni progetto trova il
            proprio ritmo, ma alcune tappe restano invariate.
          </p>
        </div>
        <div className="chisiamo-process-layout">
          <figure className="chisiamo-process-figure" data-reveal>
            <Photo
              src="/assets/fornace.webp"
              alt="Maestro vetraio al lavoro in fornace — rappresentazione generata"
              width="1200"
              height="900"
              className="chisiamo-process-img"
            />
            <figcaption className="chisiamo-process-caption">
              Lavorazione in fornace &#xb7; Immagine generata per il progetto
            </figcaption>
          </figure>
          <ol
            className="chisiamo-process-list"
            aria-label="Fasi del processo di lavorazione"
          >
            {process.map(p => (
              <ProcessStep key={p.step} {...p} />
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · CTA finale */}
      <section className="chisiamo-cta-section" aria-labelledby="cs-cta-title">
        <figure className="chisiamo-cta-visual" data-reveal>
          <Photo
            src="/assets/hero.webp"
            alt="Luce ambrata sulla laguna di Murano — immagine generata per il progetto"
            width="1600"
            height="1000"
            className="chisiamo-cta-img"
          />
          <span className="chisiamo-cta-shade" aria-hidden="true" />
        </figure>
        <div className="chisiamo-cta-copy" data-reveal>
          <p className="eyebrow">MURANO &middot; VENEZIA</p>
          <h2 id="cs-cta-title" className="chisiamo-cta-title">
            Due modi di avvicinarsi<br />a Ca&#x2019;&nbsp;Lumina.
          </h2>
          <p className="chisiamo-cta-text">
            Puoi esplorare il catalogo esistente oppure avviare un dialogo per
            una creazione pensata attorno alle tue esigenze. Per le richieste
            personalizzate forniamo un preventivo dettagliato e un modello
            grafico tridimensionale del progetto &mdash; cos&igrave; puoi valutare forma e
            proporzioni dell&#x2019;oggetto prima che entri in fornace.
          </p>
          <p className="chisiamo-cta-note">
            Il servizio di modellazione tridimensionale &egrave; illustrativo,
            descritto nell&#x2019;ambito di questo progetto dimostrativo.
          </p>
          <div className="chisiamo-cta-actions">
            <ButtonLink
              to="/shop"
              aria-label="Scopri le creazioni Ca&#x2019; Lumina disponibili nello shop"
            >
              Scopri le creazioni
            </ButtonLink>
            <ButtonLink
              to="/contatti"
              secondary
              aria-label="Contattaci per una richiesta personalizzata"
            >
              Richiesta personalizzata
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}

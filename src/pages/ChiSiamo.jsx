import { useEffect } from 'react';
import { Breadcrumb, ButtonLink, Photo } from '../components/UI.jsx';
import '../chi-siamo.css';

/* ─── Hook: header sempre visibile (solo su questa pagina) ──────────────── */
/* Aggiunge una classe al <body> mentre la pagina è aperta e la toglie
   quando si esce: così Layout.jsx e Header.jsx restano intatti. */

function useStickyHeader() {
  useEffect(() => {
    document.body.classList.add('chisiamo-sticky-header');
    return () => document.body.classList.remove('chisiamo-sticky-header');
  }, []);
}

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
    period: '1920s',
    image: '/assets/ondina.webp',
    imageAlt: 'Vaso ambrato, collezione Classica — immagine illustrativa',
    text: 'L’atelier nasce sull’isola, in uno spazio piccolo affacciato sul canale. I primi pezzi escono dalla fornace come esperimenti: forme semplici, superfici irregolari, luce che entra e si spezza in modi imprevisti.',
  },
  {
    period: '1950s',
    image: '/assets/canaletto.webp',
    imageAlt: 'Vaso Canaletto con filamenti rossi e ambrati — immagine illustrativa',
    text: 'Il dopoguerra porta nuove materie prime e nuovi occhi. I maestri vetrai cominciano a dialogare con il disegno industriale, senza abbandonare il gesto manuale. La tavolozza si allarga: ambra, blu profondo, verde acqua.',
  },
  {
    period: '1980s',
    image: '/assets/millefiori.webp',
    imageAlt: 'Vaso Millefiori con motivi multicolore — immagine illustrativa',
    text: 'L’atelier diventa una piccola maison. Si consolida il metodo: ogni pezzo nasce da un disegno condiviso tra chi progetta e chi lavora il vetro. Nulla viene prodotto in serie; ogni oggetto rimane una variazione sul tema.',
  },
  {
    period: '2000s',
    image: '/assets/soffio.webp',
    imageAlt: 'Scultura Soffio in vetro trasparente e blu — immagine illustrativa',
    text: 'Il dialogo con designer esterni porta forme più essenziali. Il catalogo si riduce, la ricerca si approfondisce. Ca’ Lumina sceglie di fare poche cose, con cura: vasi, coppe, sculture, lampade.',
  },
  {
    period: 'Oggi',
    image: '/assets/laguna.webp',
    imageAlt: 'Coppa Laguna in vetro azzurro e blu — immagine illustrativa',
    text: 'La maison lavora con un piccolo gruppo di artigiani e collabora con studi di design che condividono l’attenzione alla materia. Ogni stagione porta una selezione nuova, tenuta insieme da un filo comune: la luce che trasforma il vetro.',
  },
];

const process = [
  {
    step: '01',
    label: 'Idea e disegno',
    text: 'Ogni pezzo comincia su carta. Il designer traccia la forma, studia le proporzioni, indica i colori possibili. Il disegno non è un progetto definitivo: è una conversazione da aprire.',
  },
  {
    step: '02',
    label: 'Confronto con i maestri',
    text: 'Il disegno entra in fornace solo dopo un dialogo con i maestri vetrai. Insieme valutano cosa il vetro può fare e cosa non può: le curve possibili, gli spessori, i passaggi di colore. Il progetto si affina.',
  },
  {
    step: '03',
    label: 'Prototipo',
    text: 'Il primo pezzo soffiato è il banco di prova. Si osserva come la luce attraversa la parete, come il colore cambia con la temperatura del vetro fuso, dove la forma regge e dove cede. Il prototipo guida le correzioni.',
  },
  {
    step: '04',
    label: 'Lavorazione in fornace',
    text: 'Con il progetto definito, la lavorazione avanza in fornace. Il calore, il soffio e il movimento delle canne costruiscono la forma pezzo per pezzo. Ogni oggetto richiede ore e non ammette interruzioni.',
  },
  {
    step: '05',
    label: 'Raffreddamento e rifinitura',
    text: 'Il vetro raffredda lentamente per evitare tensioni interne. Poi viene esaminato, tagliato se necessario, levigato e firmato. Solo i pezzi che soddisfano l’occhio critico dei maestri entrano nel catalogo.',
  },
];

/* ─── Componenti locali ──────────────────────────────────────────────────── */

/* Scrive i decenni come "1920s": la "s" è sempre minuscola. */
function Decade({ value }) {
  const m = /^(\d+)s$/.exec(value);
  if (!m) return value;
  return (
    <>
      {m[1]}
      <span className="chisiamo-decade-s">s</span>
    </>
  );
}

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
        <p className="chisiamo-tl-period"><Decade value={period} /></p>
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
  useStickyHeader();
  useReveal('.chisiamo-page');

  return (
    <div className="container page chisiamo-page">
      <Breadcrumb items={[{ label: 'Chi siamo' }]} />

      {/* 1 · Apertura */}
      <header className="chisiamo-hero" data-reveal>
        <div className="chisiamo-hero-copy">
          <p className="eyebrow">LA NOSTRA STORIA</p>
          <h1 className="chisiamo-hero-title">
            La luce prende forma.<br />
            A Murano, dai 1920<span className="chisiamo-decade-s">s</span>.
          </h1>
          <p className="chisiamo-hero-lead">
            Fondata negli Anni Venti, Vetreria Ca’ Lumina è una maison di vetro
            artistico di Murano. La sua storia incontra oggi la ricerca e le
            collaborazioni con designer contemporanei.
          </p>
          <p className="chisiamo-hero-lead">
            Tutto comincia sull’isola, dove il vetro è da secoli un mestiere,
            una lingua e un modo di guardare il mondo. Da quella cultura la
            maison ha ereditato la pazienza del gesto e il rispetto per la
            materia, senza trasformarli in nostalgia.
          </p>
          <p className="chisiamo-hero-lead">
            Oggi quel patrimonio dialoga con il design contemporaneo: forme
            essenziali, colori misurati, oggetti pensati per gli spazi in cui
            viviamo. Ogni creazione porta con sé un legame con Murano e uno
            sguardo rivolto al presente.
          </p>
        </div>
        <figure className="chisiamo-hero-figure">
          <div className="chisiamo-frame">
            <Photo
              src="/assets/fornace.webp"
              alt="Lavorazione del vetro in fornace — rappresentazione generata per il progetto"
              width="1200"
              height="900"
              className="chisiamo-hero-img"
              eager
            />
          </div>
          <figcaption className="chisiamo-caption">
            Il gesto e la materia · Rappresentazione illustrativa
          </figcaption>
        </figure>
      </header>

      {/* 2 · Manifesto */}
      <section className="chisiamo-bridge" aria-labelledby="cs-bridge-title">
        <div className="chisiamo-bridge-inner">
          <div className="chisiamo-bridge-copy" data-reveal>
            <p className="eyebrow">CA’ LUMINA · MURANO</p>
            <h2 id="cs-bridge-title" className="chisiamo-bridge-heading">
              La materia non trattiene la luce.<br />
              <em>La lascia diventare racconto.</em>
            </h2>
            <p className="chisiamo-bridge-text">
              Ogni pezzo nasce da un incontro tra il fuoco, le mani di un maestro
              vetraio e la visione di un designer. Il risultato non è mai identico
              al disegno: la materia porta con sé una propria intelligenza.
            </p>
            <p className="chisiamo-bridge-text">
              Il vetro, per Ca’ Lumina, non è un contenitore di luce ma un suo
              interlocutore. La trasparenza lascia passare i raggi, mentre gli
              spessori, le curve e i passaggi di colore ne deviano il cammino e lo
              trasformano in riflessi, ombre ambrate, lampi di blu.
            </p>
            <p className="chisiamo-bridge-text">
              Per questo ogni oggetto cambia durante la giornata e a seconda della
              stanza in cui vive: la luce del mattino lo racconta in un modo,
              quella della sera in un altro. Guardare un vaso o una coppa significa
              seguire una storia che il vetro scrive ogni volta di nuovo. È questa
              la nostra visione: oggetti che non chiudono la luce, ma la lasciano
              diventare racconto.
            </p>
          </div>
          <div className="chisiamo-bridge-media">
            <figure data-reveal>
              <div className="chisiamo-frame">
                <Photo
                  src="/assets/soffio.webp"
                  alt="Scultura Soffio: vetro trasparente attraversato da un nastro blu"
                  width="800"
                  height="1000"
                  className="chisiamo-bridge-img"
                />
              </div>
              <figcaption className="chisiamo-caption">
                La trasparenza · Immagine illustrativa
              </figcaption>
            </figure>
            <figure data-reveal>
              <div className="chisiamo-frame">
                <Photo
                  src="/assets/laguna.webp"
                  alt="Coppa Laguna: vetro azzurro con linee blu"
                  width="800"
                  height="600"
                  className="chisiamo-bridge-img"
                />
              </div>
              <figcaption className="chisiamo-caption">
                Il colore · Immagine illustrativa
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3 · Timeline */}
      <section className="chisiamo-timeline-section" aria-labelledby="cs-timeline-title">
        <div className="section-heading chisiamo-section-head" data-reveal>
          <h2 id="cs-timeline-title">Una storia di vetro</h2>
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
          <div className="section-heading chisiamo-section-head">
            <h2 id="cs-process-title">Dall’idea all’oggetto</h2>
          </div>
          <p className="chisiamo-process-lead">
            La collaborazione tra designer e artigiani è il cuore del metodo
            Ca’ Lumina. Non esiste un iter fisso: ogni progetto trova il
            proprio ritmo, ma alcune tappe restano invariate.
          </p>
        </div>
        <div className="chisiamo-process-layout">
          <figure className="chisiamo-process-figure" data-reveal>
            <div className="chisiamo-frame">
              <Photo
                src="/assets/fornace.webp"
                alt="Maestro vetraio al lavoro in fornace — rappresentazione generata"
                width="1200"
                height="900"
                className="chisiamo-process-img"
              />
            </div>
            <figcaption className="chisiamo-caption">
              Lavorazione in fornace · Immagine generata per il progetto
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

      {/* 5 · Invito finale */}
      <section className="chisiamo-cta-section" aria-labelledby="cs-cta-title">
        <figure className="chisiamo-cta-visual">
          <Photo
            src="/assets/hero.webp"
            alt="Luce ambrata sulla laguna di Murano — immagine generata per il progetto"
            width="1600"
            height="1000"
            className="chisiamo-cta-img"
          />
        </figure>
        <div className="chisiamo-cta-copy" data-reveal>
          <p className="eyebrow">MURANO · VENEZIA</p>
          <h2 id="cs-cta-title" className="chisiamo-cta-title">
            Due modi di avvicinarsi<br />a Ca’ Lumina.
          </h2>
          <p className="chisiamo-cta-text">
            Puoi esplorare il catalogo esistente oppure avviare un dialogo per
            una creazione pensata attorno alle tue esigenze.
            Per le richieste personalizzate forniamo un preventivo dettagliato
            e un modello grafico tridimensionale del progetto, così puoi valutare
            forma e proporzioni dell’oggetto prima che entri in fornace.
          </p>
          <p className="chisiamo-cta-note">
            Il servizio di modellazione tridimensionale è illustrativo,
            descritto nell’ambito di questo progetto dimostrativo.
          </p>
          <div className="chisiamo-cta-actions">
            <ButtonLink
              to="/shop"
              aria-label="Scopri le creazioni Ca’ Lumina disponibili nello shop"
            >
              Scopri le creazioni
            </ButtonLink>
            <ButtonLink
              to="/contatti"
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

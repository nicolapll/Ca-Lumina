import { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { Header } from '../components/Header.jsx';
import { ButtonLink, Photo } from '../components/UI.jsx';
import '../chi-siamo.css';

const timeline = [
  {
    period: 'Anni Venti',
    title: 'Le origini narrative',
    text: 'Il brief colloca la nascita della maison nella Murano degli anni Venti: una memoria immaginaria che dà profondità al racconto.',
  },
  {
    period: 'Anni Cinquanta',
    title: 'Materia e nuovi linguaggi',
    text: 'La tradizione incontra il disegno moderno. Colore, proporzione e trasparenza diventano un modo nuovo di osservare il vetro.',
  },
  {
    period: 'Anni Ottanta',
    title: 'Una maison contemporanea',
    text: 'Nel racconto Ca’ Lumina, il dialogo tra progettista e maestro vetraio costruisce un metodo fatto di variazioni, non di serie.',
  },
  {
    period: 'Anni Duemila',
    title: 'La ricerca continua',
    text: 'Forme più essenziali e una selezione più raccolta portano la cultura del vetro negli spazi contemporanei.',
  },
];

const principles = [
  {
    label: 'Segno',
    text: 'Il disegno definisce ritmo, equilibrio e proporzioni prima che la materia entri in scena.',
  },
  {
    label: 'Colore',
    text: 'Campioni, canne e murrine immaginano profondità, trasparenze e passaggi cromatici.',
  },
  {
    label: 'Materia',
    text: 'La luce completa il progetto e rende ogni forma diversa durante il corso della giornata.',
  },
];

function useReveal() {
  useEffect(() => {
    const elements = [...document.querySelectorAll('.chisiamo-page [data-reveal]')];
    if (!elements.length) return;
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -7%' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export function ChiSiamo() {
  useReveal();

  return (
    <div className="chisiamo-page">
      <section className="chisiamo-hero" aria-labelledby="chisiamo-title">
        <Header immersive />
        <Photo
          src="/assets/about-glass-abstract-v2.webp"
          alt="Dettaglio astratto di vetro ambrato attraversato dalla luce, rappresentazione illustrativa"
          width="1536"
          height="1024"
          className="chisiamo-hero-image"
          eager
        />
        <div className="chisiamo-hero-copy" data-reveal>
          <h1 id="chisiamo-title">
            La luce prende forma.
            <br />
            A Murano, dagli anni Venti.
          </h1>
          <p>
            Ca’ Lumina racconta una maison muranese immaginaria, nata
            dall’incontro tra cultura del vetro e sensibilità contemporanea.
          </p>
          <a className="chisiamo-line-link" href="#storia">
            Scopri la storia <ArrowDown size={17} />
          </a>
        </div>
      </section>

      <section className="chisiamo-manifesto" aria-labelledby="manifesto-title">
        <div className="chisiamo-manifesto-inner" data-reveal>
          <h2 id="manifesto-title">
            La materia non trattiene la luce.
            <br />
            <em>La lascia diventare racconto.</em>
          </h2>
          <div>
            <p>
              Nel progetto Ca’ Lumina, il vetro è una materia viva: attraversa
              il tempo, cambia con il punto di osservazione e conserva l’energia
              del gesto che gli dà forma.
            </p>
            <p>
              La tradizione non viene trattata come un’immagine ferma, ma come
              un sapere capace di dialogare con il disegno e con gli interni di oggi.
            </p>
          </div>
        </div>
      </section>

      <section className="chisiamo-story" id="storia" aria-labelledby="story-title">
        <div className="chisiamo-story-heading" data-reveal>
          <h2 id="story-title">Una storia di vetro</h2>
          <p>
            Quattro momenti narrativi raccontano come memoria, ricerca e design
            costruiscono l’identità della maison.
          </p>
        </div>
        <ol className="chisiamo-timeline">
          {timeline.map((item) => (
            <li key={item.period} data-reveal>
              <span aria-hidden="true" />
              <p>{item.period}</p>
              <h3>{item.title}</h3>
              <div>{item.text}</div>
            </li>
          ))}
        </ol>

        <div className="chisiamo-story-gallery" aria-label="Gesti e luoghi del racconto Ca’ Lumina">
          <figure className="chisiamo-story-gesture" data-reveal>
            <Photo
              src="/assets/about-design-hands.webp"
              alt="Mani che disegnano e misurano una forma in vetro, rappresentazione illustrativa"
              width="1536"
              height="1024"
              className="chisiamo-story-image"
            />
            <figcaption>Il gesto precede la materia · Rappresentazione illustrativa</figcaption>
          </figure>
          <figure className="chisiamo-story-place" data-reveal>
            <Photo
              src="/assets/about-murano-reflection.webp"
              alt="Riflessi color ambra e blu sulla laguna davanti a un edificio di Murano, rappresentazione illustrativa"
              width="1536"
              height="1024"
              className="chisiamo-story-image"
            />
            <figcaption>Murano, luce e riflessi · Rappresentazione illustrativa</figcaption>
          </figure>
        </div>
      </section>

      <section className="chisiamo-process" aria-labelledby="process-title">
        <figure className="chisiamo-process-visual" data-reveal>
          <Photo
            src="/assets/about-design-table-v2.webp"
            alt="Schizzi, campioni colorati e strumenti sul tavolo creativo, rappresentazione illustrativa"
            width="1536"
            height="1024"
            className="chisiamo-process-image"
          />
          <figcaption>
            Segni, campioni e materia · Rappresentazione illustrativa
          </figcaption>
        </figure>
        <div className="chisiamo-process-copy" data-reveal>
          <h2 id="process-title">Il nostro processo creativo</h2>
          <p className="chisiamo-process-lead">
            Prima del fuoco, ogni forma è un’intuizione. Nel racconto della
            maison, il progetto accompagna la materia senza cancellarne
            l’imprevedibilità.
          </p>
          <dl>
            {principles.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="chisiamo-final" aria-labelledby="chisiamo-final-title">
        <div data-reveal>
          <h2 id="chisiamo-final-title">Scopri le nostre collezioni.</h2>
          <p>Tre linguaggi, una sola materia: tradizione, essenzialità e colore.</p>
          <ButtonLink to="/collezioni">
            Esplora le collezioni
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}

import { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { ButtonLink, Photo } from '../components/UI.jsx';
import '../chi-siamo.css';

const timeline = [
  {
    period: '1924',
    title: 'La prima fornace',
    text: 'Mauro Tezzan, maestro vetraio, apre una bottega di due stanze a Murano. Sua moglie Laura disegna i decori e segue i clienti.',
  },
  {
    period: '1958',
    title: 'La seconda generazione',
    text: 'Il figlio Giorgio porta in bottega le murrine e i colori vivi. Nascono i primi pezzi della collezione Millefiori.',
  },
  {
    period: '1989',
    title: 'Forme nuove',
    text: 'Giorgio lavora con giovani designer veneziani: linee più essenziali e blu profondi danno vita alla collezione Contemporanea.',
  },
  {
    period: 'Oggi',
    title: 'Un regalo che resta',
    text: 'La nipote Elena guida la bottega con quattro maestri vetrai e porta i pezzi online, pronti da regalare.',
  },
];

const principles = [
  {
    label: 'Disegno',
    text: 'Elena e i maestri decidono forma, proporzioni e colori su carta e con piccoli campioni di vetro.',
  },
  {
    label: 'Fuoco',
    text: 'Il maestro raccoglie il vetro fuso a circa 1.100 °C e lo soffia con la canna: da 4 a 12 ore per un pezzo.',
  },
  {
    label: 'Riposo',
    text: 'Il pezzo si raffredda lentamente in forno per una notte intera, così il vetro non si crepa. Poi viene controllato, firmato e certificato.',
  },
];

const people = [
  { name: 'Elena Tezzan', role: 'Terza generazione, guida la bottega', text: 'Disegna le nuove forme con i maestri e segue ogni pezzo fino alla spedizione.' },
  { name: 'Andrea Zennaro', role: 'Maestro vetraio · Classica', text: 'In fornace dal 1994. Le costolature a spirale dell’Ondina sono sue.' },
  { name: 'Lucia Boscolo', role: 'Maestra delle murrine · Millefiori', text: 'Taglia a mano ogni fetta di canna. Ha imparato da Giorgio Tezzan.' },
  { name: 'Davide Vianello', role: 'Maestro vetraio · Contemporanea', text: 'In fornace dal 2006. Lavora i blu e i pezzi sommersi.' },
  { name: 'Paolo Bertoldo', role: 'Molatura e finitura', text: 'Controlla, firma e prepara ogni pezzo con il suo certificato.' },
];

const chapters = [
  ['chi-siamo', 'Chi siamo'],
  ['storia', 'La storia'],
  ['processo', 'Come nasce un pezzo'],
  ['persone', 'Le persone'],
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
      <section className="lv-about-intro" id="chi-siamo" aria-labelledby="chisiamo-title">
        <p className="lv-label">Chi siamo</p>
        <h1 id="chisiamo-title">Tre generazioni.<br />Una fornace a Murano.</h1>
        <p>
          Dal 1924 la famiglia Tezzan soffia il vetro a mano. Pochi pezzi al
          mese, ognuno firmato e accompagnato dal suo certificato.
        </p>
      </section>

      <nav className="lv-subnav lv-about-subnav" aria-label="Sezioni della pagina">
        {chapters.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
      </nav>

      <figure className="lv-about-photo">
        <Photo
          src="/assets/foto/vetro-canna.jpg"
          alt="Vetro appena soffiato, ancora incandescente sulla canna, in bianco e nero"
          width="1400"
          height="933"
          eager
        />
      </figure>

      <section className="chisiamo-manifesto" aria-labelledby="manifesto-title">
        <div className="chisiamo-manifesto-inner" data-reveal>
          <h2 id="manifesto-title">
            Il vetro non si produce.
            <br />
            <em>Si lavora a mano.</em>
          </h2>
          <div>
            <p>
              In bottega non ci sono stampi in serie né macchine. Ogni vaso
              nasce da una goccia di vetro fuso, soffiata e girata a mano
              finché prende la sua forma.
            </p>
            <p>
              Per questo due pezzi dello stesso modello non sono mai identici.
              È ciò che rende un oggetto Ca’ Lumina un regalo da tramandare.
            </p>
          </div>
        </div>
      </section>

      <section className="chisiamo-story" id="storia" aria-labelledby="story-title">
        <div className="chisiamo-story-heading" data-reveal>
          <h2 id="story-title">Una storia di vetro</h2>
          <p>
            Quattro date raccontano come una bottega di due stanze è diventata
            Ca’ Lumina.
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
              src="/assets/foto/fornace-bocca.jpg"
              alt="La bocca del forno di una fornace di Murano"
              width="1300"
              height="975"
              className="chisiamo-story-image"
            />
            <figcaption>La bocca del forno, a 1.100 gradi</figcaption>
          </figure>
          <figure className="chisiamo-story-place" data-reveal>
            <Photo
              src="/assets/foto/murano-canale.jpg"
              alt="Il Canale degli Angeli a Murano, con le case colorate affacciate sull’acqua"
              width="1600"
              height="1066"
              className="chisiamo-story-image"
            />
            <figcaption>Il canale davanti alla fornace, a Murano</figcaption>
          </figure>
        </div>
      </section>

      <section className="chisiamo-process" id="processo" aria-labelledby="process-title">
        <figure className="chisiamo-process-visual" data-reveal>
          <Photo
            src="/assets/foto/canne-colore.jpg"
            alt="Un maestro di Murano accanto al banco con le canne e le murrine di vetro colorato"
            width="1400"
            height="1000"
            className="chisiamo-process-image"
          />
          <figcaption>
            Le canne di vetro colorato pronte per le murrine
          </figcaption>
        </figure>
        <div className="chisiamo-process-copy" data-reveal>
          <h2 id="process-title">Come nasce un pezzo</h2>
          <p className="chisiamo-process-lead">
            Dal primo disegno al pezzo finito passano da due a tre settimane.
            Il lavoro si divide in tre fasi.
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

      <section className="lv-people" id="persone" aria-labelledby="people-title">
        <div className="lv-head" data-reveal>
          <p className="lv-label">Le persone</p>
          <h2 id="people-title">Chi lavora in fornace</h2>
        </div>
        <ul className="lv-people-grid">
          {people.map((person) => (
            <li key={person.name} data-reveal>
              <h3>{person.name}</h3>
              <p className="lv-people-role">{person.role}</p>
              <p>{person.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="chisiamo-final" aria-labelledby="chisiamo-final-title">
        <div data-reveal>
          <h2 id="chisiamo-final-title">Scopri le nostre collezioni.</h2>
          <p>Classica, Contemporanea e Millefiori: tre stili nati in tre generazioni.</p>
          <ButtonLink to="/collezioni">
            Esplora le collezioni
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}

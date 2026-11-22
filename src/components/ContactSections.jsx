import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactProcessSteps, professionalProfiles } from '../data/contact.js';
import { ButtonLink, Photo } from './UI.jsx';

function openAssistant() {
  window.dispatchEvent(
    new CustomEvent('calumina:open-chat', { detail: { prompt: '' } }),
  );
}

export function ContactIntro() {
  return (
    <div className="contatti-intro" data-reveal>
      <h1>Una domanda può accendere una forma.</h1>
      <span className="contatti-intro-rule" aria-hidden="true" />
      <p>
        Puoi chiedere informazioni sulle creazioni del catalogo oppure simulare
        il brief di un concept personalizzato. Raccontaci un colore, uno spazio
        o l’occasione che hai in mente.
      </p>
      <figure className="contatti-intro-visual">
        <Photo
          src="/assets/about-glass-light.webp"
          alt="Riflessi di luce su un dettaglio di vetro ambrato, rappresentazione illustrativa"
          width="1024"
          height="1536"
        />
        <figcaption><span>Materia e luce</span> Dettaglio illustrativo del vetro</figcaption>
      </figure>
      <button type="button" className="contatti-assistant-link" onClick={openAssistant}>
        <MessageCircle size={25} />
        <span>
          Preferisci una risposta veloce?
          <strong>Chiedi all’assistente</strong>
        </span>
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export function ContactProcess() {
  return (
    <section className="contatti-process" aria-labelledby="contact-process-title">
      <h2 className="sr-only" id="contact-process-title">
        Come funziona la simulazione
      </h2>
      <ol>
        {contactProcessSteps.map((item) => (
          <li key={item.step} data-reveal>
            <span>{item.step}.</span>
            <h3>{item.label}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ContactProfessionals({ onSelect }) {
  return (
    <section className="contatti-professionals" aria-labelledby="professionals-title">
      <div className="contatti-professionals-heading" data-reveal>
        <p className="eyebrow">SU MISURA E PROGETTI</p>
        <h2 id="professionals-title">Una forma pensata<br />per uno spazio preciso.</h2>
        <p>
          Tre percorsi per descrivere esigenze diverse. La selezione prepara il
          modulo e simula l’avvio di un brief, senza preventivo o produzione reale.
        </p>
      </div>
      <div className="contatti-professional-grid">
        {professionalProfiles.map((profile) => (
          <button key={profile.id} type="button" onClick={() => onSelect(profile.id)} data-reveal>
            <span>{profile.number}</span>
            <strong>{profile.title}</strong>
            <p>{profile.text}</p>
            <small>Imposta il brief <ArrowRight size={15} /></small>
          </button>
        ))}
      </div>
    </section>
  );
}

export function ContactTransparency() {
  return (
    <section className="contatti-transparency" aria-labelledby="transparency-title">
      <div data-reveal>
        <h2 id="transparency-title">
          Un progetto dimostrativo,
          <br />
          <em>in totale trasparenza.</em>
        </h2>
        <div className="contatti-transparency-copy">
          <p>
            Non sono previsti appuntamenti, produzione o consegna reali. Il
            percorso personalizzato è una simulazione accademica pensata per
            mostrare come potrebbe nascere un concept Ca’ Lumina.
          </p>
          <div>
            <Link to="/informazioni">
              Scopri il progetto <ArrowRight size={17} />
            </Link>
            <button type="button" onClick={openAssistant}>
              Vai all’assistente <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactFinal() {
  return (
    <section className="contatti-final" aria-labelledby="contact-final-title" data-reveal>
      <h2 id="contact-final-title">Scopri le collezioni nel nostro Shop.</h2>
      <ButtonLink to="/shop">
        Vai allo Shop
      </ButtonLink>
    </section>
  );
}

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Photo } from './UI.jsx';

function ContactField({ label, error, errorId, hint, extraClass = '', children }) {
  const className = `contatti-field${extraClass ? ` ${extraClass}` : ''}`;
  const hintId = hint ? `${children.props.id}-hint` : undefined;

  return (
    <div className={className}>
      <label htmlFor={children.props.id}>{label}</label>
      {children}
      {hint ? <p id={hintId} className="contatti-hint">{hint}</p> : null}
      {error ? <p id={errorId} className="field-error">{error}</p> : null}
    </div>
  );
}

function ContactSuccess({ onReset }) {
  return (
    <div className="form-success" role="status">
      <CheckCircle2 size={38} />
      <p className="eyebrow">MESSAGGIO RICEVUTO</p>
      <h2 id="ct-form-title">Grazie per averci scritto.</h2>
      <p>
        Il servizio di recapito ha accettato il messaggio di prova insieme alle
        preferenze selezionate.
      </p>
      <button className="button secondary" onClick={onReset}>
        Scrivi un nuovo messaggio
      </button>
    </div>
  );
}

export function ContactForm({
  data,
  errors,
  state,
  error,
  onChange,
  onTopicChange,
  onSubmit,
  onReset,
}) {
  return (
    <section
      className="contatti-form-section"
      id="scrivici"
      aria-labelledby="ct-form-title"
    >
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
            <strong>Il modulo viene verificato.</strong> Se il servizio di recapito è
            configurato, i dati di prova vengono inoltrati all’indirizzo del progetto.
          </li>
          <li>
            <strong>La risposta usa la tua email.</strong> Argomento e modalità
            selezionata vengono inclusi nel riepilogo ricevuto dal gruppo.
          </li>
          <li>
            <strong>Nessun impegno reale.</strong> Il brief personalizzato è una
            simulazione accademica e non genera appuntamenti o acquisti.
          </li>
        </ul>
      </div>

      <div className="contatti-form-panel" data-reveal>
        {state === 'sent' ? (
          <ContactSuccess onReset={onReset} />
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <div className="contatti-form-heading">
              <p className="eyebrow">PARLIAMO DI VETRO</p>
              <h2 id="ct-form-title">Raccontaci la tua idea.</h2>
              <p>
                Puoi chiedere informazioni sul catalogo oppure simulare il brief di
                un concept personalizzato. Bastano nome ed email: il resto è facoltativo.
              </p>
            </div>

            <ContactField label="Nome *" error={errors.name} errorId="name-error">
              <input
                id="name"
                name="name"
                className="contatti-input"
                autoComplete="name"
                required
                maxLength={100}
                placeholder="Il tuo nome"
                value={data.name}
                onChange={(event) => onChange('name', event.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
            </ContactField>

            <ContactField label="Email *" error={errors.email} errorId="email-error">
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
                onChange={(event) => onChange('email', event.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
            </ContactField>

            <ContactField
              label={<>Di cosa hai bisogno? <span>(facoltativo)</span></>}
              error={errors.topic}
              errorId="topic-error"
            >
              <select
                id="topic"
                name="topic"
                className="contatti-input contatti-select"
                value={data.topic}
                onChange={(event) => onTopicChange(event.target.value)}
                aria-invalid={!!errors.topic}
                aria-describedby={errors.topic ? 'topic-error' : undefined}
              >
                <option value="">Scegli un’opzione</option>
                <option value="info">Desidero maggiori informazioni</option>
                <option value="custom">Desidero simulare un concept personalizzato</option>
              </select>
            </ContactField>

            <div aria-live="polite">
              {data.topic === 'custom' ? (
                <ContactField
                  extraClass="contatti-field-reveal"
                  label={<>Modalità immaginata <span>(facoltativo)</span></>}
                  error={errors.meeting}
                  errorId="meeting-error"
                  hint="È una preferenza narrativa e non genera un appuntamento reale."
                >
                  <select
                    id="meeting"
                    name="meeting"
                    className="contatti-input contatti-select"
                    value={data.meeting}
                    onChange={(event) => onChange('meeting', event.target.value)}
                    aria-invalid={!!errors.meeting}
                    aria-describedby={errors.meeting ? 'meeting-error' : 'meeting-hint'}
                  >
                    <option value="">Nessuna preferenza</option>
                    <option value="inperson">Incontro in atelier (simulazione)</option>
                    <option value="video">Videochiamata (simulazione)</option>
                  </select>
                </ContactField>
              ) : null}
            </div>

            <ContactField
              label={<>Il tuo messaggio <span>(facoltativo)</span></>}
              error={errors.message}
              errorId="message-error"
            >
              <textarea
                id="message"
                name="message"
                className="contatti-input"
                rows="6"
                maxLength={4000}
                placeholder="Una creazione, una stanza, un’occasione…"
                value={data.message}
                onChange={(event) => onChange('message', event.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
            </ContactField>

            <div className="honeypot" aria-hidden="true">
              <label>
                Sito web
                <input
                  name="website"
                  tabIndex="-1"
                  autoComplete="off"
                  value={data.website}
                  onChange={(event) => onChange('website', event.target.value)}
                />
              </label>
            </div>

            <div className="contatti-demo-note">
              <strong>Progetto dimostrativo</strong>
              <span>
                Usa dati di fantasia. Il brief e le modalità di confronto sono
                simulazioni: non sono previsti appuntamenti, visite o servizi reali.{' '}
                <Link to="/informazioni">Informazioni sui dati</Link>.
              </span>
            </div>

            {error ? <p className="error-box" role="alert">{error}</p> : null}

            <button className="button contatti-submit" disabled={state === 'sending'}>
              {state === 'sending' ? 'Invio in corso…' : 'Invia il messaggio'}
              <ArrowRight size={18} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

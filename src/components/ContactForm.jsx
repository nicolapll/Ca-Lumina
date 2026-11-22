import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function ContactField({ label, error, errorId, hint, children }) {
  return (
    <div className="contatti-field">
      <label htmlFor={children.props.id}>{label}</label>
      {children}
      {hint ? <p id={`${children.props.id}-hint`} className="contatti-hint">{hint}</p> : null}
      {error ? <p id={errorId} className="field-error">{error}</p> : null}
    </div>
  );
}

function ContactSuccess({ onReset }) {
  return (
    <div className="contatti-success" role="status">
      <CheckCircle2 size={42} />
      <h2>Messaggio ricevuto.</h2>
      <p>
        Il servizio di recapito ha accettato il messaggio di prova insieme alle
        preferenze selezionate.
      </p>
      <button type="button" className="button secondary" onClick={onReset}>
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
    <div className="contatti-form-panel" id="scrivici" data-reveal>
      {state === 'sent' ? (
        <ContactSuccess onReset={onReset} />
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <div className="contatti-form-heading">
            <h2>Progetto dimostrativo</h2>
            <p>Richiesta di prova, senza impegno reale.</p>
          </div>

          <ContactField label="Nome *" error={errors.name} errorId="name-error">
            <input
              id="name"
              name="name"
              type="text"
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
              value={data.topic}
              onChange={(event) => onTopicChange(event.target.value)}
              aria-invalid={!!errors.topic}
              aria-describedby={errors.topic ? 'topic-error' : undefined}
            >
              <option value="">Scegli un’opzione</option>
              <option value="info">Informazioni sulle creazioni</option>
              <option value="custom">Simula un concept personalizzato</option>
            </select>
          </ContactField>

          <div aria-live="polite">
            {data.topic === 'custom' ? (
              <>
                <ContactField
                  label={<>Profilo del progetto <span>(facoltativo)</span></>}
                  error={errors.profile}
                  errorId="profile-error"
                >
                  <select
                    id="profile"
                    name="profile"
                    value={data.profile}
                    onChange={(event) => onChange('profile', event.target.value)}
                    aria-invalid={!!errors.profile}
                    aria-describedby={errors.profile ? 'profile-error' : undefined}
                  >
                    <option value="">Scegli il profilo</option>
                    <option value="private">Privato o collezionista</option>
                    <option value="interior">Interior designer o architetto</option>
                    <option value="hospitality">Hotel o hospitality</option>
                  </select>
                </ContactField>
                <ContactField
                  label={<>Modalità immaginata <span>(facoltativo)</span></>}
                  error={errors.meeting}
                  errorId="meeting-error"
                  hint="La selezione non genera un appuntamento reale."
                >
                  <select
                    id="meeting"
                    name="meeting"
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
              </>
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
              rows="5"
              maxLength={4000}
              placeholder="Raccontaci la tua idea, esigenza o richiesta…"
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

          <p className="contatti-privacy-note">
            Usa dati di fantasia. Non sono previsti appuntamenti, acquisti o
            servizi reali. <Link to="/informazioni">Informazioni sui dati</Link>.
          </p>

          {error ? <p className="error-box" role="alert">{error}</p> : null}

          <button className="button contatti-submit" disabled={state === 'sending'}>
            {state === 'sending' ? 'Invio in corso…' : 'Invia il messaggio'}
            <ArrowRight size={18} />
          </button>
        </form>
      )}
    </div>
  );
}

import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { request } from '../utils.js';
import { track } from '../analytics.js';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const [code, setCode] = useState('');
  const requestId = useRef(crypto.randomUUID());

  async function submit(event) {
    event.preventDefault();
    if (state === 'sending' || state === 'sent') return;
    setState('sending');
    setError('');
    try {
      const result = await request('/api/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email, consent, requestId: requestId.current, website: '' }),
      });
      setCode(result.promotionCode || 'BENVENUTO10');
      setState('sent');
      track('sign_up', { method: 'newsletter_demo' });
    } catch (submissionError) {
      setError(submissionError.message);
      setState('idle');
      requestId.current = crypto.randomUUID();
    }
  }

  return (
    <section className="footer-newsletter" aria-labelledby="newsletter-title">
      <div>
        <p className="eyebrow">LETTERE DALLA BOTTEGA</p>
        <h2 id="newsletter-title">Una nuova creazione,<br />quando prende luce.</h2>
      </div>
      {state === 'sent' ? (
        <div className="newsletter-success" role="status">
          <CheckCircle2 size={24} aria-hidden="true" />
          <div>
            <strong>Richiesta dimostrativa ricevuta.</strong>
            <p>Codice Stripe test: <b>{code}</b> · 10% se configurato nel pannello Stripe.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <label htmlFor="newsletter-email">Email</label>
          <div className="newsletter-input-row">
            <input
              id="newsletter-email"
              type="email"
              required
              maxLength="254"
              autoComplete="email"
              placeholder="nome@email.it"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button aria-label="Invia richiesta di iscrizione" disabled={state === 'sending'}>
              <ArrowRight size={19} />
            </button>
          </div>
          <label className="newsletter-consent">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
            />
            <span>Acconsento alla richiesta dimostrativa. Usa un’email di prova.</span>
          </label>
          {error ? <p className="newsletter-error" role="alert">{error}</p> : null}
        </form>
      )}
    </section>
  );
}


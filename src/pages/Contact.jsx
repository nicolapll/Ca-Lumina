import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm.jsx';
import {
  ContactFinal,
  ContactIntro,
  ContactProfessionals,
  ContactProcess,
  ContactTransparency,
} from '../components/ContactSections.jsx';
import { EMPTY_CONTACT } from '../data/contact.js';
import { request } from '../utils.js';
import '../contatti.css';
import '../contatti-responsive.css';

function useReveal(scope) {
  useEffect(() => {
    const elements = [...document.querySelectorAll(`${scope} [data-reveal]`)];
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
      { threshold: 0.12, rootMargin: '0px 0px -6%' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [scope]);
}

export function Contact() {
  const [params] = useSearchParams();
  const profileParam = ['private', 'interior', 'hospitality'].includes(params.get('profilo')) ? params.get('profilo') : '';
  const productParam = (params.get('prodotto') || '').replace(/[^a-z0-9-]/gi, '').slice(0, 50);
  const [data, setData] = useState(() => ({
    ...EMPTY_CONTACT,
    ...(params.get('percorso') === 'su-misura' || profileParam || productParam
      ? {
          topic: 'custom',
          profile: profileParam || 'private',
          message: productParam ? `Vorrei partire dalla creazione ${productParam} per immaginare un concept personalizzato.` : '',
        }
      : {}),
  }));
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const requestId = useRef(crypto.randomUUID());

  useReveal('.contatti-page');

  useEffect(() => {
    document.body.classList.add('contact-page-active');
    return () => document.body.classList.remove('contact-page-active');
  }, []);

  const renewRequest = () => {
    requestId.current = crypto.randomUUID();
  };

  const change = (key, value) => {
    setData((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
    setError('');
    renewRequest();
  };

  const changeTopic = (value) => {
    setData((current) => ({
      ...current,
      topic: value,
      profile: value === 'custom' ? current.profile : '',
      meeting: value === 'custom' ? current.meeting : '',
    }));
    setErrors((current) => ({ ...current, topic: '', profile: '', meeting: '' }));
    setError('');
    renewRequest();
  };

  const selectProfessional = (profile) => {
    setData((current) => ({ ...current, topic: 'custom', profile }));
    setErrors((current) => ({ ...current, topic: '', profile: '' }));
    setError('');
    renewRequest();
    document.getElementById('scrivici')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestAnimationFrame(() => document.getElementById('profile')?.focus({ preventScroll: true }));
  };

  const reset = () => {
    setState('idle');
    setData(EMPTY_CONTACT);
    setErrors({});
    setError('');
    renewRequest();
  };

  async function submit(event) {
    event.preventDefault();
    if (state === 'sending' || state === 'sent') return;

    const nextErrors = {};
    if (!data.name.trim()) nextErrors.name = 'Inserisci il tuo nome.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      nextErrors.email = 'Inserisci un indirizzo email valido.';
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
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
    } catch (submissionError) {
      setError(submissionError.message);
      setErrors(submissionError.fields || {});
      setState('idle');
    }
  }

  return (
    <div className="contatti-page">
      <section className="contatti-opening" aria-label="Contatti Ca’ Lumina">
        <ContactIntro />
        <ContactForm
          data={data}
          errors={errors}
          state={state}
          error={error}
          onChange={change}
          onTopicChange={changeTopic}
          onSubmit={submit}
          onReset={reset}
        />
      </section>
      <ContactProfessionals onSelect={selectProfessional} />
      <ContactProcess />
      <ContactTransparency />
      <ContactFinal />
    </div>
  );
}

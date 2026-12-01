import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Logo } from './UI.jsx';
import { Header } from './Header.jsx';
import { Chatbot } from './Chatbot.jsx';
import { CartDrawer } from './CartDrawer.jsx';
import { CookieBanner, openCookieSettings } from './CookieBanner.jsx';
import { initAnalytics, trackPageView } from '../analytics.js';
import { useStore } from '../store.jsx';
import { departments } from '../data/catalog.js';
import { Newsletter } from './Newsletter.jsx';

const links = [
  ['/', 'Home'],
  ['/collezioni', 'Collezioni'],
  ['/shop', 'Shop'],
  ['/chi-siamo', 'Chi siamo'],
  ['/journal', 'Journal'],
  ['/contatti', 'Contatti'],
];

export function Layout() {
  const { toast, storageError } = useStore();
  const location = useLocation();
  const footerRef = useRef();
  const hasEmbeddedHeader = location.pathname === '/';

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    } else {
      window.scrollTo(0, 0);
    }
    const id = setTimeout(
      () => document.getElementById('main')?.focus({ preventScroll: true }),
      10,
    );
    return () => clearTimeout(id);
  }, [location.pathname, location.hash]);

  useEffect(() => { initAnalytics(); }, []);

  // Una visita in GA4 a ogni cambio di pagina; il ritardo lascia aggiornare il titolo.
  useEffect(() => {
    const id = setTimeout(trackPageView, 50);
    return () => clearTimeout(id);
  }, [location.pathname]);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      footer.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            footer.classList.add('is-visible');
            observer.disconnect();
          }
        }),
      { threshold: 0.08 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Vai al contenuto</a>
      {!hasEmbeddedHeader ? <Header immersive solid inflow /> : null}
      <main id="main" tabIndex="-1"><Outlet /></main>
      <footer ref={footerRef} className="site-footer">
        <Newsletter />
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>L’arte del vetro di Murano,<br />tra tradizione e contemporaneità.</p>
          </div>
          <div>
            <h3>Navigazione</h3>
            {links.map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}
          </div>
          <div>
            <h3>Shop</h3>
            {departments.map((d) => <Link key={d.slug} to={'/shop?categoria=' + encodeURIComponent(d.name)}>{d.name}</Link>)}
          </div>
          <div>
            <h3>Servizio clienti</h3>
            <Link to="/informazioni#spedizioni">Spedizioni e resi</Link>
            <Link to="/informazioni#faq">Domande frequenti</Link>
            <Link to="/preferiti">Le tue creazioni preferite</Link>
            <Link to="/contatti">Contattaci</Link>
            <Link to="/contatti?percorso=su-misura&profilo=interior#scrivici">Su misura e professionisti</Link>
          </div>
          <div>
            <h3>L’atelier</h3>
            <p className="location"><MapPin size={16} />Murano, Venezia</p>
            <p>Tradizione, materia e ricerca.<br />La luce prende forma.</p>
            <Link to="/chi-siamo" className="text-link footer-story">
              La nostra storia <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Vetreria Ca’ Lumina · Progetto accademico JEVE. Bottega e famiglia Tezzan sono immaginarie: prezzi, spedizioni e certificati sono simulati e i pagamenti sono solo di prova. Foto di fornace e Murano da Wikimedia Commons.
          </span>
          <span className="footer-legal">
            <Link to="/informazioni">Informazioni sul progetto e privacy</Link>
            <button type="button" className="footer-cookie-link" onClick={openCookieSettings}>Preferenze cookie</button>
          </span>
        </div>
      </footer>
      <Chatbot />
      <CartDrawer />
      <CookieBanner />
      {toast ? (
        <div className="toast" role="status">
          {toast}<Link to="/carrello">Vedi carrello →</Link>
        </div>
      ) : null}
      {storageError ? (
        <div className="storage-warning" role="status">
          Il browser non consente di salvare il carrello dopo la chiusura.
        </div>
      ) : null}
    </>
  );
}

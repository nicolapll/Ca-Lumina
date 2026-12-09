# Vetreria Ca’ Lumina

E-commerce dimostrativo per **Vetreria Ca’ Lumina**, maison immaginaria di vetro di Murano, realizzato per la task di gruppo della JEVE Fall Recruitment 2026 (area IT).

**Sito online:** https://ca-lumina.vercel.app

Lo stile si ispira alla brand identity di [lasvit.com](https://www.lasvit.com), come richiesto dalla consegna: palette bianco e nero, impaginazione editoriale, pulsanti sottili e grande spazio alle immagini. Il racconto è centrato sulla lavorazione artigianale e sui maestri vetrai.

Ca’ Lumina, i suoi prodotti, i maestri e le recensioni sono di fantasia. Le foto dei prodotti sono generate con l’AI per evitare problemi di copyright. Le foto della fornace e di Murano sono foto reali con licenza Creative Commons, con i crediti nella pagina Informazioni. Nessuna immagine è copiata da Lasvit o da altri marchi.

## Come provarlo

| Cosa | Come |
| --- | --- |
| Acquisto di prova | Aggiungi un prodotto al carrello e vai al checkout. Su Stripe usa la carta `4242 4242 4242 4242`, una data di scadenza futura e un CVC qualsiasi di tre cifre. Non viene addebitato nulla. |
| Codice sconto | `BENVENUTO10`: 10% di sconto, da inserire nella pagina di pagamento Stripe. |
| Spedizione | Gratuita sopra i 500 €, 18 € sotto questa soglia. |
| Assistente | Il pulsante in basso a destra apre la chat con l’assistente AI (Gemini), che consiglia i prodotti del catalogo. |
| Contatti | Il modulo invia davvero un’email al gruppo tramite Resend. |

## Cosa contiene

- **Home**, **Collezioni**, **Shop** e **schede prodotto**:
  - 32 creazioni divise in 7 reparti e 3 collezioni (Classica, Contemporanea, Millefiori);
  - filtri per collezione, colore e prezzo, con ricerca e ordinamento;
  - preferiti;
  - tre foto per ogni prodotto: vista completa, dettaglio e foto ambientata. Le foto si scorrono con le frecce su pc e col dito su telefono.
- **Carrello e checkout**:
  - il carrello è un pannello laterale e resta salvato nel browser;
  - il pagamento passa da Stripe Checkout in modalità test.
- **Chi siamo**, **Contatti**, **Journal** (4 articoli sul vetro di Murano) e **Informazioni** (privacy, spedizioni, resi, crediti fotografici).
- **Google Analytics 4**:
  - si attiva solo se il visitatore accetta i cookie;
  - registra le pagine visitate e gli eventi dello shop (prodotti visti, aggiunte al carrello, newsletter, pagamenti di prova).
- **Dashboard Power BI**: collegata ad Analytics, è consegnata a parte e non è inclusa in questa repository.

## Sicurezza

- I prezzi vengono ricalcolati dal server partendo dal catalogo: non si possono modificare dal browser.
- La pagina di conferma è protetta da un cookie di sessione firmato. Funziona solo nel browser che ha iniziato il pagamento.
- Ogni tentativo di pagamento ha un identificativo unico, così un doppio clic non crea ordini doppi.
- Le chiavi Stripe live vengono rifiutate: il sito accetta solo chiavi di test.
- Le chiavi dei servizi (Stripe, Gemini, Resend, segreto di sessione) sono salvate solo nelle variabili d’ambiente di Vercel, mai nel codice.

## Tecnologie

React 19, Vite 7 e React Router 7 per il sito. Per le API: Node.js in locale e funzioni serverless su Vercel. Servizi esterni: Stripe Checkout (test), Gemini, Resend e Google Analytics 4. Font Playfair Display e Montserrat, icone Lucide.

## Avvio in locale

Serve Node.js 22.12 o successivo.

```bash
npm ci
npm run dev
```

Poi apri http://localhost:3000. Gli altri comandi:

```bash
npm test          # 25 test automatici
npm run build     # crea la versione da pubblicare in dist/
npm run preview   # serve la build con le API sulla porta 3000
```

Il sito funziona anche senza chiavi: catalogo, filtri, preferiti, carrello e chat (con risposte locali) restano attivi. Per abilitare pagamento, email e AI, copia `.env.example` in `.env.local` e compila i valori. Il file `.env.local` è escluso da Git.

| Variabile | Contenuto |
| --- | --- |
| `STRIPE_SECRET_KEY` | Chiave Stripe di test `sk_test_...` |
| `SESSION_SECRET` | Segreto casuale di almeno 32 caratteri |
| `GEMINI_API_KEY` | Chiave di Google AI Studio per l’assistente |
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | Invio delle email del modulo contatti e della newsletter |
| `VITE_GA_MEASUREMENT_ID` | ID pubblico di Google Analytics 4 (`G-...`) |
| `SITE_URL` | Indirizzo del sito senza slash finale (facoltativo su Vercel) |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Facoltativi: rendono persistente il limite alle richieste ripetute |

## Struttura

- `src/pages`, `src/components`: pagine e componenti.
- `src/data`: catalogo, articoli del Journal, informazioni e testi SEO.
- `src/*.css`: stili del sito.
- `public/assets`: logo e immagini.
- `server`: API (checkout, conferma ordine, contatti, newsletter, assistente) con validazione e sicurezza.
- `api`: adattatori delle API per Vercel.
- `tests`: test automatici.
- `docs`: crediti delle immagini e licenze.

## Gruppo

Nicola Pellizzato e Romeo Luvisotto. Riccardo Del Giudice ha partecipato alla prima parte del progetto.

Il racconto completo delle fasi di lavoro e delle criticità è nella relazione di gruppo consegnata insieme a questa repository.

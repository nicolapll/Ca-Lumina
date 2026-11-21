# Vetreria Ca’ Lumina

Sito dimostrativo JEVE, sviluppato in React + Vite con API Node.js. Direzione visiva ricostruita dal mockup approvato: avorio, ambra e rame, Playfair Display e Montserrat, immagini grandi e griglie essenziali. Logo originale conservato senza modifiche.

Ca’ Lumina è una maison di fantasia della consegna: immagini generate e catalogo immaginario sono intenzionali. Non occorrono fotografie o recapiti di un’azienda reale.

## Stato della consegna — 14 novembre 2026

Il codice delle pagine e delle funzionalità è implementato. Catalogo, ricerca, filtri, preferiti, galleria e carrello persistente funzionano senza credenziali esterne. Il concierge usa Gemini quando è configurato e passa automaticamente a risposte locali quando non lo è. Checkout Stripe test, modulo contatti e richiesta newsletter tramite Resend sono implementati sul server: per usarli occorre configurare le variabili sotto. In loro assenza viene mostrato un errore esplicito, senza false conferme.

Il repository GitHub è presente; credenziali private e verifiche dei servizi esterni restano separate dal codice. Il progetto non è stato aperto in Google Antigravity. Google Doc e presentazione sono forniti come contenuti Markdown da trasferire e completare con i contributi effettivi del gruppo.

25 test automatici superati e build riuscita. Le pagine principali sono state ricontrollate anche nel browser: vedere `docs/VERIFICA_13_NOVEMBRE.md`. Le proposte di revisione estetica dell’intero sito sono in `docs/REVISIONE_DESIGN.md`.

## Avvio sul tuo PC Windows

1. Installa Node.js 22.12 o successivo compatibile con Vite 7 e npm.
2. Estrai lo ZIP: contiene la cartella `sito`. Copiala in `C:\Users\ricca\Desktop\JEVE\GRUPPO\` così che `package.json` si trovi direttamente dentro `...\sito\`. Se la destinazione contiene già modifiche, conserva una copia e confronta i file prima di sostituirli.
3. Apri PowerShell nella cartella del progetto ed esegui:

```powershell
cd "C:\Users\ricca\Desktop\JEVE\GRUPPO\sito"
npm ci
npm run dev
```

Apri `http://localhost:3000`. Non aprire `index.html` con un doppio clic: routing e API richiedono il server.

```powershell
npm test
npm run build
npm run preview
```

`preview` serve la build e le API sulla porta 3000. Ferma il server precedente con Ctrl+C prima di avviare un altro comando sulla stessa porta. Se cambi porta, aggiorna anche `SITE_URL`.

## Configurazione dei servizi

Copia `.env.example` in `.env.local`, compila i valori privati e riavvia il server. Il file è escluso da Git. Non usare il prefisso `VITE_` per i segreti.

| Variabile | Contenuto |
| --- | --- |
| `SITE_URL` | Origine esatta senza slash finale, in locale `http://localhost:3000`; su Vercel dominio HTTPS del deploy |
| `SESSION_SECRET` | Segreto casuale di almeno 32 caratteri, stabile fra i deploy |
| `STRIPE_SECRET_KEY` | Solo chiave sandbox `sk_test_...`; chiavi live rifiutate |
| `GEMINI_API_KEY` | Chiave privata creata in Google AI Studio per il concierge; non usare il prefisso `VITE_` |
| `RESEND_API_KEY` | Chiave privata del servizio di recapito |
| `CONTACT_FROM` | Mittente verificato su Resend |
| `CONTACT_TO` | Indirizzo del gruppo autorizzato a ricevere i messaggi di prova |
| `VITE_GA_MEASUREMENT_ID` | Identificatore pubblico GA4 `G-...`; non è una chiave segreta |
| `UPSTASH_REDIS_REST_URL` | Facoltativo: endpoint Redis REST per i limiti delle richieste |
| `UPSTASH_REDIS_REST_TOKEN` | Facoltativo: token privato Redis REST |

Per generare il segreto sul tuo PC:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Il limite alle richieste ripetute funziona in memoria, anche su Vercel; Upstash Redis è facoltativo e lo rende persistente tra le istanze. Non inserire i segreti nella chat, nel repository o nelle schermate della presentazione.

### Percorso Stripe test

Il server crea una Checkout Session con prezzi in centesimi ricavati dal proprio catalogo. La spedizione protetta dimostrativa costa 18 € sotto 500 € ed è gratuita dalla soglia; il calcolo viene ripetuto dal server. Il checkout ospitato raccoglie indirizzo e carta test, permette codici promozionali e non espone i dati della carta al sito. Confezione regalo e biglietto vengono convalidati e conservati nei metadati della sessione.

Per provare `BENVENUTO10`, creare nel pannello Stripe in modalità test un coupon del 10% e un promotion code con quel codice. L’interfaccia accetta codici promozionali, ma non crea automaticamente il coupon nell’account Stripe.

Il ritorno a `/conferma?session_id=...` non basta per confermare l’ordine: l’API interroga Stripe, controlla la modalità test, il proprietario della sessione tramite cookie firmato HttpOnly, stato completato e pagato, valuta e totali. Un altro browser non può leggere quella conferma. Il carrello viene aggiornato solo dopo verifica. La chiave di idempotenza evita duplicati nei tentativi ripetuti con lo stesso carrello, email e identificativo del tentativo.

Dopo la configurazione, provare carta `4242 4242 4242 4242`, scadenza futura e CVC di tre cifre; poi controllare conferma, riepilogo e carrello. Eseguire anche un annullamento e un errore seguendo la documentazione ufficiale Stripe test. Non usare carte reali.

Non ci sono webhook, gestione magazzino, evasione ordini o database clienti: le Checkout Session conservate da Stripe sono la fonte dell’esito dimostrativo. Questo flusso non è un sistema di commercio reale e non deve essere convertito in live cambiando soltanto una chiave.

### Modulo contatti

Nome ed email sono obbligatori; messaggio facoltativo. Per i concept personalizzati il modulo distingue privati, interior/architettura e hospitality. Validazione nel browser e sul server, honeypot, limite richieste e idempotenza. La conferma compare solo dopo l’accettazione da parte di Resend, che non equivale a una garanzia di consegna nella casella. Verificare ricezione e cartella spam del destinatario con un invio autorizzato dopo la configurazione.

### Newsletter dimostrativa

Il modulo nel footer invia al gruppo, tramite Resend, una richiesta dimostrativa e mostra il codice test `BENVENUTO10`. Non crea una mailing list e non invia campagne: per un utilizzo reale servirebbero un gestore iscritti, informativa completa, cancellazione e prova del consenso.

### Concierge AI

Il browser invia soltanto il messaggio e gli ultimi otto passaggi della conversazione alla rotta protetta `/api/assistant`. La chiave Gemini resta sul server. Il modello riceve il catalogo autorevole, non può proporre ID inesistenti e restituisce al massimo tre schede prodotto; il server filtra comunque il risultato prima di mostrarlo.

Senza `GEMINI_API_KEY`, in caso di limite gratuito o di errore del provider, la chat continua con risposte locali su budget, collezioni, colori, prodotti e informazioni del progetto. Non inserire dati personali nella chat. Dopo aver aggiunto la variabile su Vercel occorre creare un nuovo deployment perché venga applicata.

## Pagine

`/`, `/collezioni`, `/shop`, `/prodotto/ondina` (e altri nove prodotti), `/chi-siamo`, `/contatti`, `/preferiti`, `/carrello`, `/checkout`, `/conferma`, `/informazioni`, stato pagina/prodotto non trovato.

## Dove modificare

- `src/data/catalog.js`: dieci prodotti immaginari, prezzi in centesimi, immagini, materiali e dimensioni indicative.
- `src/data/info.js`: informazioni e FAQ condivise dal chatbot e dalle pagine.
- `src/styles.css`: sistema grafico generale.
- `src/immersive.css`: Hero, header e animazioni iniziali.
- `src/product.css`: impaginazione delle schede prodotto.
- `public/assets`: logo originale e fotografie illustrative generate, ottimizzate WebP.
- `src/pages` e `src/components`: pagine e controlli condivisi.
- `server`: API, validazione, cookie e server locale.
- `api`: adattatori serverless per Vercel.
- `tests/core.test.mjs` e `tests/journey.test.mjs`: 22 controlli con provider simulati, catalogo, concierge e FAQ.

## GitHub e Vercel

Crea un repository nel profilo o nell’organizzazione scelti dal gruppo. Se non esiste già un repository nella cartella, inizializza Git, aggiungi i file e crea un commit; collega poi il remote del repository effettivo. Non includere `node_modules`, `dist` o file `.env` con valori. Non sovrascrivere la cronologia di un progetto esistente.

Importa quel repository in Vercel. Root directory: cartella che contiene `package.json` (scegli `sito` solo se è una sottocartella del repository). Preset Vite, comando `npm run build`, output `dist`, Node 22. Le API sono in `api/`; `vercel.json` contiene la riscrittura SPA e gli header. Imposta i segreti nelle variabili del progetto, aggiorna `SITE_URL` con il dominio effettivo e ridistribuisci. Usa origini e variabili coerenti per ogni ambiente Preview/Production. Verifica anche l’apertura diretta di `/prodotto/ondina`.

Queste istruzioni non costituiscono un deploy eseguito. Dopo la pubblicazione occorre verificare cookie, redirect, Stripe, email e rate limiting sull’ambiente reale. Per le anteprime social imposta `og:image` in `index.html` con l’URL assoluto dell’asset sul dominio definitivo e verifica l’anteprima nel servizio destinatario.

Riferimenti ufficiali: [Vite su Vercel](https://vercel.com/docs/frameworks/frontend/vite), [deploy Vite](https://vite.dev/guide/static-deploy), [Gemini API](https://ai.google.dev/gemini-api/docs), [variabili Vercel](https://vercel.com/docs/environment-variables), [Stripe Checkout](https://docs.stripe.com/payments/checkout), [Stripe testing](https://docs.stripe.com/testing), [Resend](https://resend.com/docs/api-reference/emails/send-email).

## Materiali di consegna

- `docs/VERIFICA.md`: controlli eseguiti e limiti.
- `docs/GOOGLE_DOC.md`: testo pronto per il documento di gruppo.
- `docs/PRESENTAZIONE.md`: traccia della presentazione.
- `docs/ASSET_E_LICENZE.md`: provenienza e licenze delle risorse di progetto.
- `docs/STATO_PROGETTO.md`: punto di ripresa e attività esterne da completare.
- `docs/reference`: mockup e prompt forniti, conservati per continuità.

Il brief ha precedenza sul mockup: la fondazione è negli anni ’20, non nel 1968. Non sono stati inventati telefono, indirizzo stradale o profili social. Certificato, disponibilità, recensioni e condizioni commerciali sono presentati esplicitamente come fac-simile o scenari dimostrativi. GA4 è integrato con consenso; la dashboard Power BI non è inclusa nella repository.

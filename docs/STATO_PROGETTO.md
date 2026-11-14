# Stato per riprendere il lavoro

Aggiornato: 13 novembre 2026.

Ca’ Lumina è una maison immaginaria per la consegna JEVE. Non si attendono fotografie o recapiti reali. Le immagini generate, il catalogo e le misure sono materiali progettuali validi per questa consegna.

## Implementato

Tutte le pagine; catalogo di otto creazioni; Hero immersiva con navbar integrata, zoom iniziale e microanimazioni; schede prodotto rifinite; ricerca, filtri, ordinamento, preferiti, carrello persistente; FAQ; API Stripe test e Resend. Originali del logo conservati, font locali, risorse WebP.

In questa revisione: testi coerenti con il carattere accademico; eliminate promesse di dati aziendali futuri; aggiunte FAQ per Marea, Soffio e progetto; aggiornati documentazione e test. Nessun nuovo restyling globale: le proposte sono in REVISIONE_DESIGN.md.

## Verificato ora

Build riuscita e 18 test automatici. Flusso API simulato con prezzi, cookie, attesa, conferma, scadenza e accesso negato; dieci prodotti e FAQ. Generazione HTML di 11 pagine, filtri, stato vuoto, preferiti e recupero carrello da archivio simulato. Nove rotte HTTP rispondono; SVG servito con MIME corretto.

## Non verificato ora

Interazioni reali e resa finale nel browser, inclusi animazioni, focus e responsive. Browser non utilizzabile nell’ambiente corrente: Chromium da shell non si avvia; il browser desktop avviato non riceve i comandi per assenza della connessione di accessibilità. I controlli di generazione HTML non sono prove di interazione. Le verifiche browser della versione iniziale, registrate il 12 novembre, non certificano le modifiche successive.

Non è stato modificato il disco C: del PC dell’utente. Non sono stati effettuati un pagamento Stripe sandbox reale, un recapito email, un deploy Vercel o una pubblicazione GitHub.

## Restano per la consegna

1. Collaudo desktop/mobile nel browser e correzioni conseguenti.
2. Collegamento credenziali Stripe test, sessione, Resend e Redis; pagamento sandbox e recapito email effettivi.
3. Apertura in Antigravity e documentazione del suo utilizzo, richiesto dal brief.
4. Repository del gruppo, deploy Vercel e verifica sul dominio finale.
5. Documento Google e presentazione con contributi reali del gruppo.
6. Scelta delle proposte estetiche, senza confonderle con interventi già eseguiti.

Il pacchetto CaLumina-sito.zip aggiornato è completo: non richiede gli ZIP di aggiornamento precedenti. Conservare eventuali configurazioni locali .env e modifiche personali prima di sostituire la cartella.

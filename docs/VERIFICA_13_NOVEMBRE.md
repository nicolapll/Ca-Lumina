# Verifica della revisione accademica — 13 novembre 2026

## Stato dei primi tre passi richiesti

| Passo | Esito effettivo |
| --- | --- |
| Applicazione ultimo aggiornamento e controllo | Copia di lavoro confrontata byte per byte con l’ultimo ZIP, senza differenze prima delle modifiche. Il disco Windows dell’utente non è accessibile. Browser locale e desktop non utilizzabili per il collaudo: parte visiva aperta. |
| Percorso di acquisto | Test API simulato e controlli di generazione HTML completati. Non equivalgono a click reali o a un pagamento sulla piattaforma Stripe. |
| Contenuti | Allineati alla maison immaginaria: niente attesa di fotografie, recapiti, orari o schede tecniche reali; note e documentazione coerenti. |

## Verifiche riuscite

- `npm test`: 18 test, 18 passati.
- `npm run build`: build Vite completata.
- Percorso API con provider simulato: due Vasi Ondina a 480 euro, totale 960 euro, prezzo del browser ignorato, cookie di appartenenza, stato in attesa, conferma pagata, rilettura stabile, accesso senza cookie rifiutato e sessione scaduta.
- Test precedenti: quantità e prodotti invalidi, prezzi, cookie, Stripe live rifiutato, totali incoerenti, metodi/origine HTTP, validazione contatti, messaggio vuoto, errore provider, honeypot e limiti.
- Catalogo: dieci identificativi unici, asset presenti, prezzi autorevoli per ciascun prodotto.
- FAQ: Marea, Soffio, sculture e natura accademica coerenti.
- Rendering HTML statico in Node: Home, Collezioni, Shop, Preferiti, Prodotto, Chi siamo, Contatti, Carrello, Checkout, Conferma, Informazioni.
- Stati renderizzati: filtro Sculture, ricerca senza risultati, preferiti salvati, carrello da archivio simulato a due Ondina, stato di annullamento e rifiuto di dati carrello invalidi.
- Server della build: nove rotte rispondono HTTP 200; logo SVG con MIME corretto.

## Cosa questi test non dimostrano

Il rendering HTML non prova geometria CSS, funzionamento dei controlli al click, focus, tastiera, salvataggio effettivo nel browser, transizioni o responsive. L’archivio usato per il controllo del carrello è una simulazione in memoria, non localStorage di un browser.

Il provider nel test API è simulato. Non è stato compiuto un pagamento Stripe sandbox effettivo, né una consegna email o una chiamata Redis reale. Non vengono dichiarati punteggi Lighthouse, conformità WCAG o assenza di errori di console.

## Revisione estetica

Analizzati il mockup approvato, le dodici immagini utilizzate e la struttura di tutte le pagine. Osservazioni e proposte sono in REVISIONE_DESIGN.md. Non sono screenshot della build finale e non è stato simulato un collaudo visivo.

Le verifiche del 12 novembre in VERIFICA.md si riferiscono alla versione iniziale: non certificano gli aggiornamenti successivi.

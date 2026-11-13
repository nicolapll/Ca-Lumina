# Verifica — 12 novembre 2026

## Controlli automatici

`npm test`: 14 test, 14 superati. Provider esterni sostituiti da risposte controllate: non sono prove di collegamento a servizi reali.

Copertura: prezzi autorevoli; quantità invalide e identificativi anomali; consolidamento righe duplicate; messaggio contatto vuoto; firma/scadenza cookie; rifiuto chiavi Stripe live; importi in centesimi e idempotenza; conferma non autorizzata; proprietario e stato del pagamento; riepilogo incoerente; accettazione contatto solo su risposta positiva; fallimento provider/honeypot/limiti; origine e metodo HTTP; FAQ essenziali.

`npm run build`: completato con Vite 7.3.8. Nessun punteggio Lighthouse o certificazione WCAG dichiarati.

## Browser

Chrome remoto, server Node con build di produzione. Desktop circa 1363×936; viste responsive in iframe da 390×844, 768×1024 e 1440×3100. Nei frame con scrollbar lo spazio utile è 375, 753 e 1425 px. Non è un test su hardware iOS/Android o Safari.

| Prova | Esito osservato |
| --- | --- |
| Home desktop | Immagini caricate, composizione e gerarchia confrontate con mockup |
| Home smartphone/tablet | Ritaglio adattato, nessun overflow orizzontale osservato |
| Menu mobile | Apertura e navigazione allo Shop funzionanti |
| Shop | Categoria Vasi: quattro risultati; ordinamento crescente corretto; ricerca senza risultati e reset a sei prodotti |
| Filtri mobile | Pannello apribile e contenuti leggibili |
| Prodotto | Quantità, aggiunta e navigazione funzionanti; nessun overflow mobile |
| Galleria | Dialog aperto; Escape lo chiude e restituisce focus a Ingrandisci immagine |
| Preferiti | Selezione mantenuta dopo ricaricamento |
| Carrello | Persistenza dopo ricaricamento; due Ondina = 960 €; rimozione e stato vuoto funzionanti |
| Checkout | Stato senza configurazione esplicito; carrello conservato; layout mobile senza overflow |
| Conferma | Senza sessione mostra Ordine non confermato; URL sconosciuto mostra pagina non trovata |
| Contatti | Errori su nome/email mancanti; messaggio vuoto ammesso; servizio non configurato non mostra falso successo |
| Chi siamo e Contatti mobile | Nessun overflow orizzontale osservato |
| Chatbot | Domanda ambra propone Ondina e apre la scheda; Escape chiude e restituisce focus al pulsante |
| Console produzione | Nell’ultima lettura comparivano errori dell’estensione del browser, non del codice dell’app; nessun errore applicativo osservato durante i percorsi provati |

In sviluppo il tunnel del browser remoto segnalava errori WebSocket HMR. La verifica conclusiva è stata eseguita sulla build di produzione servita dallo stesso backend. Il comando `dev` nel pacchetto è ripristinato alla modalità sviluppo normale.

## Confronto con il riferimento

Home del mockup isolata dalla tavola e screenshot del sito portati entrambi a 537 px di larghezza per il confronto proporzionale. Controllati header, rapporto della hero, griglia a tre collezioni, quattro opere, blocco atelier e gerarchie. Corrette scala di logo e testi desktop, separazione semantica del titolo e leggibilità della descrizione mobile.

Differenze da asset mancanti: fotografie sostitutive generate, dettagli delle collezioni ricavati dalle immagini prodotto, nessuna skyline decorativa originale, JPG del logo con fondo bianco visibile nel footer. Non è una riproduzione fotografica esatta.

Adattamenti funzionali/accessibili: Contatti in navigazione; assenza account non previsto; carrello e preferiti operativi; nessun indicatore di slider senza slider; descrizione e CTA sotto la foto su smartphone; checkout ospitato Stripe; focus visibile e chiusura da tastiera. Date e dati inesatti/non confermati del mockup corretti o omessi. Il footer resta scuro ma contiene soltanto informazioni disponibili.

## Da verificare con accessi effettivi

Pagamento sandbox completo, annullamento sul provider, carta rifiutata, ripetizione del ritorno di una sessione pagata, richiesta email effettivamente ricevuta, Upstash e distribuzione Vercel. Non eseguiti perché non sono state fornite credenziali/configurazioni. Non si devono segnare come superati prima di provarli.

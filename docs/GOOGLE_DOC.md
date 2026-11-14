> Aggiornamento 13 novembre 2026: maison immaginaria, immagini generate intenzionali, otto prodotti, Hero immersiva, 17 test automatici. Collaudo browser delle ultime modifiche e integrazioni reali ancora da completare; consultare STATO_PROGETTO.md.

# Ca’ Lumina — documento di progetto

Testo pronto da copiare in Google Docs; non è stato creato un documento online. Completare nomi, contributi reali e link finali.

## Obiettivo

Realizzare un sito responsive per Vetreria Ca’ Lumina che racconti la maison muranese e permetta di esplorare un catalogo e provare un acquisto tramite Stripe test. Il brief colloca le origini negli anni ’20 e sottolinea la relazione con il design contemporaneo.

## Direzione grafica

Priorità: brief PDF, logo originale, mockup approvato, prompt operativo, Lasvit come riferimento secondario. La Home riprende la hero con vaso ambrato a destra, il titolo serif a sinistra, tre collezioni, quattro opere selezionate e il blocco atelier. Fondi avorio e minerale, caratteri Playfair Display e Montserrat, bottoni rame scuro e bordi sottili. Il rame dei controlli è più scuro del logo per migliorare il contrasto; il logo rimane invariato. Nessuna nuova direzione grafica o effetto estraneo al riferimento.

## Scelte tecniche

React e Vite per il frontend; Node.js per API locali e adattatori Vercel. Catalogo e FAQ centralizzati. Carrello e preferiti persistono nel browser. Il chatbot usa risposte predefinite condivise con le informazioni pubblicate. Stripe Checkout ospitato evita che il sito raccolga dati di carta. Prezzi e quantità vengono verificati sul server; la conferma richiede risposta del provider e cookie proprietario firmato. Resend gestisce il recapito contatti. Il limite alle richieste ripetute funziona in memoria; Redis REST è facoltativo e lo renderebbe persistente tra le istanze Vercel.

## Ruoli e contributi effettivi

| Partecipante | Responsabilità concordata | Contributo effettivo / evidenza |
| --- | --- | --- |
| Da compilare | Da compilare | Commit, revisione o materiale realizzato |
| Da compilare | Da compilare | Commit, revisione o materiale realizzato |
| Da compilare | Da compilare | Commit, revisione o materiale realizzato |

La generazione iniziale del codice e delle immagini illustrative è stata assistita da Codex. Nessun contributo è attribuito a un membro del gruppo senza conferma.

## Criticità e soluzioni

- Il mockup riportava 1968, in contrasto con il brief: usati gli anni ’20.
- Mancano le fotografie originali: generate sostituzioni dichiarate, coerenti per soggetto, luce e palette.
- Mancano contatti e politiche ufficiali: non pubblicati dati inventati; FAQ trasparenti sulle informazioni non disponibili.
- Il testo mobile rischiava di sovrapporsi all’oggetto: spostata la descrizione in una fascia chiara sotto la fotografia.
- Nella prima verifica desktop alcuni testi erano troppo piccoli rispetto al mockup: aumentate proporzioni di logo, titoli e testi di accompagnamento.
- Nessuna credenziale esterna disponibile: servizi preparati con errori espliciti e test automatici a provider simulati, senza successo fittizio.
- L’ambiente di sviluppo non accede al disco Windows dell’utente: consegna in ZIP da estrarre nella cartella concordata.

## Verifiche

Build riuscita e 14 test automatici superati. Controllati navigazione, filtri, ordinamento, preferiti, quantità, persistenza carrello, totali, errori contatti/checkout, conferma senza sessione, chatbot e focus. Verifiche responsive tramite browser e iframe; confronto visivo alla stessa scala. Dettagli e limiti nel file VERIFICA.md.

## Stato finale e consegna accademica

Codice e materiali locali pronti. Ancora necessari: configurazione e prova reale dei servizi sandbox/email; importazione e lavoro effettivo in Antigravity; repository GitHub del gruppo; deploy Vercel verificato; copia di questo documento in Google Docs con ruoli reali; presentazione finale. GA4 e Power BI non implementati, essendo facoltativi.

Link GitHub: da inserire dopo creazione.
Link Vercel: da inserire dopo deploy e verifica.
Link Google Doc: da inserire dopo creazione.
Scadenza indicata nel brief: 9 dicembre 2026, ore 23:59.

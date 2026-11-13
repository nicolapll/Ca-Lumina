# Ca’ Lumina — revisione dell’intero design

13 novembre 2026. Progetto accademico JEVE; maison e catalogo immaginari.

## Metodo e limiti

Sono stati esaminati il mockup approvato, tutte le immagini effettivamente utilizzate, i componenti di tutte le pagine, i fogli di stile e i testi. Questa è una revisione di direzione artistica e implementazione, non un collaudo visivo del sito renderizzato: il browser locale non dispone delle connessioni necessarie e il browser desktop avviato non è controllabile nell’ambiente. Non sono quindi certificati ritagli finali, assenza di overflow, tempi percepiti delle animazioni o qualità sui dispositivi reali. Non viene attribuito un voto numerico al sito.

Il concept resta quello approvato: scena iniziale luminosa con vaso ambrato, navbar integrata, Playfair Display e Montserrat, superfici avorio e accenti rame. La revisione iniziale riguardava contenuti e verifiche. Nel successivo intervento è stato implementato il punto 1 dei piccoli miglioramenti: logo SVG originale condiviso tra Home, pagine interne e footer; nel footer è presente un fondo chiaro. È stato poi implementato anche il punto 2: scala tipografica condivisa per testi secondari e controlli. Le altre proposte restano da sviluppare.

## Valutazione complessiva

La direzione è riconoscibile e coerente: il vetro è protagonista, il rapporto ambra/blu dà varietà al catalogo e la fornace introduce un contrasto utile. Il passo successivo verso un risultato più raffinato consiste nel portare tutte le pagine allo stesso livello, riducendo ripetizioni e differenze tra componenti. Ulteriori effetti non sono la priorità.

Le immagini generate sono appropriate alla consegna. La loro qualità va valutata per coerenza, composizione e continuità dell’oggetto, non per somiglianza a un archivio aziendale che non esiste. La natura accademica viene dichiarata nel footer e nelle informazioni; checkout e form mantengono avvisi espliciti di prova.

## Interventi grandi proposti

| Area | Evidenza nell’implementazione | Proposta concreta | Impatto e perimetro |
| --- | --- | --- | --- |
| Home dopo la Hero | Tre collezioni equivalenti, quattro prodotti e blocco atelier seguono griglie regolari. | Conservare la Hero e creare un ritmo più editoriale sotto: una collezione dominante e due secondarie, quattro creazioni, poi un blocco fornace più immersivo. | Alto. Modifica la composizione approvata delle sezioni inferiori; da scegliere prima dello sviluppo. |
| Chi siamo | Testo introduttivo, un’immagine con testo affiancato, tre valori e ripetizione delle collezioni. | Trasformare il racconto in tre momenti brevi: luce, materia, gesto. Usare la foto della fornace come scena principale e un dettaglio coerente di vetro; evitare una cronologia inventata. | Alto. Più identità senza cambiare il mondo del brand. |
| Shop | Filtri laterali larghi 190 px, griglia a tre colonne e molti controlli da 10–12 px. | Dare più spazio e leggibilità ai filtri; allineare rigorosamente nomi, prezzi e immagini. Su mobile mantenere un pannello apribile, con filtri attivi ben riconoscibili e reset comodo. | Alto sull’usabilità. Conservare ricerca e filtri già funzionanti. |
| Immagini del catalogo | Le prime sei immagini condividono uno studio molto chiaro; Marea e Soffio hanno fondi più caldi e scuri. | Uniformare fondo, intensità delle ombre e margini ottici delle ultime due. Conservare forma e colore degli oggetti, senza rigenerare indiscriminatamente il catalogo. | Medio/alto. Può richiedere una revisione delle immagini generate. |
| Contatti | Riprende la fotografia panoramica già usata dalla Home. | Una composizione più raccolta: dettaglio di vetro o luce sul materiale e modulo ben proporzionato. Il testo può restare narrativo senza inventare un ufficio, un indirizzo o un telefono reale. | Medio. Distinguere la pagina senza perdere coerenza. |
| Carrello e checkout | Sono funzionali, ma densità, tipografia e tabelle sono più compatte delle nuove schede. | Riprendere le separazioni sottili e le spaziature della scheda prodotto; immagini più leggibili, totali evidenti, azione principale unica. | Medio/alto. Nessuna modifica al protocollo dei pagamenti. |

La prima proposta da realizzare, dopo il collaudo visivo, è l’uniformazione del sistema grafico e delle immagini. La seconda è il ritmo editoriale di Home e Chi siamo. Non cambierei contemporaneamente font, palette, fotografie e struttura: diventerebbe difficile valutare cosa migliora davvero.

## Interventi piccoli proposti

1. **Un solo file del logo ovunque — completato.** Home, pagine interne e footer utilizzano lo stesso componente e lo stesso SVG originale, senza modifiche al file. Il footer mantiene il fondo scuro e ospita il simbolo su una piccola superficie chiara con 5 px di spazio interno. Il JPG rimane soltanto come favicon, per conservare un fondo leggibile anche nelle schede scure del browser.
2. **Scala tipografica dei controlli più leggibile — completato.** Didascalie e note da 12 px, controlli e testi di servizio da 13 px, corpo testo da almeno 14 px e campi di scrittura da 16 px. Conservate le dimensioni maggiori già presenti su desktop, i font, il logo e la Hero. Aggiornati filtri, schede prodotto, moduli, carrello, checkout, footer e messaggi dell’assistente. I controlli di ordinamento possono andare a capo; il prezzo nel carrello mobile ha una riga dedicata. Compilazione e rendering statico verificati; controllo visivo su browser ancora bloccato dall’ambiente.
3. **Pulsanti coerenti.** Oggi la Hero usa angoli di 1 px, le schede prodotto 0 e altri controlli 3 px. Scegliere un unico trattamento quasi rettangolare, con altezze e focus uniformi. Le azioni principali restino rame, le secondarie più leggere.
4. **Spaziature regolari.** Ricondurre margini tra titolo, paragrafo e azioni a pochi valori, per esempio 16, 24, 40, 64 e 96 px, con equivalenti mobili. Evitare una correzione separata per ogni schermata.
5. **Assistente più discreto.** Il pulsante desktop “Come possiamo aiutarti?” è visivamente importante rispetto alla scena fotografica. Proporrei icona e parola “Assistente”, senza apertura automatica; mantenere area cliccabile ampia e nome accessibile.
6. **Filtri attivi riconoscibili.** Un elenco compatto delle selezioni applicate con rimozione singola rende più comprensibili ricerca, colore e categoria combinati.
7. **Didascalie e avvisi meno ripetuti.** La revisione corrente ha già eliminato le promesse di dati aziendali futuri. Si può ancora uniformare posizione e tono delle note di progetto, preservando avvisi chiari per pagamento e invio dati.
8. **Stati vuoti curati.** Preferiti, carrello e ricerca senza risultati devono usare la stessa gerarchia, spaziatura e azione di recupero. Nessuna illustrazione aggiuntiva è necessaria.
9. **Footer più leggibile e meno denso.** Mantenere il fondo scuro, aumentare i testi di servizio e semplificare le colonne, evitando contatti inventati o link social senza destinazione.
10. **Coerenza del testo.** Stessa grafia “Ca’ Lumina”, stessa capitalizzazione delle collezioni, prezzi e dimensioni formattati nello stesso modo. Nei collegamenti usare verbi specifici: esplora, scopri, continua.

## Revisione pagina per pagina

| Pagina/stato | Da preservare | Primo controllo o miglioramento |
| --- | --- | --- |
| Header e Hero | Foto luminosa, logo originale, zoom unico lieve, testo HTML reale. | Controllo a 390, 768 e 1440 px e in landscape: vaso intero, contrasto della navbar, titolo e pulsanti. Gli ultimi effetti non sono stati osservati in un browser funzionante. |
| Home inferiore | Collezioni, quattro prodotti, fotografia della fornace. | Più differenza di ritmo tra sezioni; non aggiungere altri moduli ripetitivi. |
| Collezioni | Tre famiglie comprensibili e accesso diretto allo Shop filtrato. | Ritagli leggibili e titoli equilibrati; i forti zoom attuali vanno osservati alle dimensioni reali. |
| Shop | Ricerca, filtri, ordinamento, preferiti. | Leggibilità dei controlli e coerenza delle immagini; pannello mobile. |
| Prodotto | Immagine completa, dettaglio esplicitamente ricavato dalla stessa foto, dati ordinati. | Verificare il dialogo, Escape/focus, acquisto a quantità due e impaginazione a 320–390 px. |
| Chi siamo | Storia degli anni ’20 prevista dal brief, missione e fotografia del gesto. | Rendere la composizione più narrativa e meno simile a blocchi informativi standard. |
| Contatti | Modulo essenziale, messaggio facoltativo, nessuna falsa conferma. | Immagine specifica e gerarchia più curata; testi ora coerenti con progetto immaginario. |
| Carrello | Quantità modificabile, riepilogo e prosecuzione acquisto. | Spaziatura delle righe, dimensioni controlli e totale su mobile. |
| Checkout/conferma | Chiarezza della modalità test, conferma solo verificata dal server. | Prova reale con Stripe sandbox; sistemare l’estetica senza nascondere errori o stati in attesa. |
| Preferiti/stati vuoti | Recupero verso lo Shop. | Uniformare composizione e messaggi. |
| Chatbot | FAQ locali e link alle creazioni. | Pulsante meno invadente, messaggi compatti; aggiunte risposte per Marea, Soffio e natura del progetto. |
| Footer/informazioni | Trasparenza sul progetto, privacy tecnica, link utili. | Logo e leggibilità; nessun recapito di una società reale. |

## Ordine suggerito per la prossima fase estetica

1. Chiudere il collaudo browser della versione corrente e correggere difetti reali.
2. Uniformare logo, controlli, tipografia e margini.
3. Allineare le immagini di Marea e Soffio al resto del catalogo.
4. Sviluppare la nuova composizione editoriale di Home inferiore e Chi siamo.
5. Rifinire Shop, Contatti, carrello e footer con lo stesso sistema.

Non aggiungerei parallasse, cursori personalizzati, video automatici, animazioni continue, indicatori di scarsità, recensioni o riconoscimenti inventati. L’obiettivo della consegna è una maison di fantasia ben progettata, con una dimostrazione tecnica onesta e una direzione visiva coerente.

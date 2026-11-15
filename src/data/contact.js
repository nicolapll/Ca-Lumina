export const EMPTY_CONTACT = {
  name: '',
  email: '',
  topic: '',
  meeting: '',
  message: '',
  website: '',
};

export const contactHelpCards = [
  {
    number: '01',
    title: 'Informazioni sulle creazioni',
    text: 'Colori, materiali, misure, collezioni: se stai cercando una creazione già nel catalogo e vuoi capire quale fa per te, scrivici e ti aiutiamo a orientarti.',
    image: '/assets/laguna.webp',
    alt: 'Coppa Laguna in vetro azzurro e blu, immagine illustrativa',
    action: { type: 'anchor', href: '#scrivici', label: 'Scrivici' },
  },
  {
    number: '02',
    title: 'Un concept personalizzato',
    text: 'Hai in mente un oggetto che ancora non esiste? Esplora un percorso dimostrativo dalla bozza al modello 3D, pensato attorno ai tuoi spazi e ai tuoi colori.',
    image: '/assets/soffio.webp',
    alt: 'Scultura Soffio, vetro trasparente con un nastro blu, immagine illustrativa',
    action: {
      type: 'anchor',
      href: '#creazione-personalizzata',
      label: 'Come funziona',
    },
  },
  {
    number: '03',
    title: 'Un primo dialogo veloce',
    text: 'Preferisci cominciare da una domanda semplice? L’assistente del catalogo risponde su prodotti, materiali e collezioni, a qualsiasi ora.',
    image: '/assets/millefiori.webp',
    alt: 'Vaso Millefiori con motivi multicolore, immagine illustrativa',
    action: { type: 'chat', label: 'Parla con l’assistente' },
  },
];

export const contactProcessSteps = [
  {
    step: '01',
    label: 'Primo contatto',
    text: 'Compili il modulo scegliendo “Concept personalizzato” e racconti l’idea: un colore, uno spazio, un’occasione o un oggetto del catalogo da reinterpretare. Bastano poche righe e dati di fantasia.',
  },
  {
    step: '02',
    label: 'Primo dialogo',
    text: 'Nel percorso dimostrativo puoi indicare come preferiresti approfondire il brief: attraverso un incontro immaginato in atelier oppure una videochiamata simulata.',
  },
  {
    step: '03',
    label: 'Bozza a mano in 2D',
    text: 'Il racconto prosegue con una o più bozze: silhouette, proporzioni e possibili passaggi di colore diventano la base per valutare il concept.',
  },
  {
    step: '04',
    label: 'Modello 3D del progetto',
    text: 'La bozza scelta viene rappresentata come modello tridimensionale, utile a osservare forma e proporzioni e a immaginare eventuali revisioni.',
  },
  {
    step: '05',
    label: 'Stima dimostrativa',
    text: 'Il concept viene completato con una stima illustrativa di materiali, dimensioni, tempi e costo. Non costituisce un preventivo commerciale.',
  },
  {
    step: '06',
    label: 'Conferma del concept',
    text: 'Il percorso prosegue con una conferma simulata. Gli eventuali pagamenti sono esclusivamente di prova e nessun ordine dà luogo a una produzione reale.',
  },
  {
    step: '07',
    label: 'Racconto della lavorazione',
    text: 'Testi e immagini mostrano come il concept potrebbe essere tradotto in materia attraverso calore, soffio e gesto. Questa fase è una rappresentazione narrativa.',
  },
  {
    step: '08',
    label: 'Presentazione finale',
    text: 'Il percorso si conclude con la presentazione del concept e con indicazioni illustrative sulla collocazione, la luce e la cura del vetro. Non avvengono produzione o consegna reali.',
  },
];

export const contactInspirationIds = ['ondina', 'giardino', 'zaffiro'];

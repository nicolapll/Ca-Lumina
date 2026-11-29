export const FREE_SHIPPING_THRESHOLD = 50000;
export const PROTECTED_SHIPPING_PRICE = 1800;
export const WELCOME_PROMOTION_CODE = 'BENVENUTO10';

export function shippingCost(subtotal) {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : PROTECTED_SHIPPING_PRICE;
}

export function shippingRemaining(subtotal) {
  return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
}

export const commercePolicy = {
  shipping:
    'Nello scenario commerciale, ogni creazione viaggia in un imballaggio protettivo su misura con copertura contro la rottura. La consegna indicativa è di 3–5 giorni lavorativi, oppure circa 3 settimane per i pezzi su ordinazione.',
  returns:
    'Lo scenario e-commerce prevede il reso entro 14 giorni dalla consegna per le creazioni non personalizzate. I concept realizzati su specifica seguirebbero condizioni dedicate.',
  payment:
    'Il pagamento di prova avviene nella pagina protetta di Stripe. Il sito non riceve né conserva i dati della carta.',
  disclosure:
    'Condizioni, disponibilità e tempi descrivono una simulazione accademica: non avvengono addebiti, produzioni o consegne reali.',
};

const availability = {
  ondina: ['Su ordinazione', 'Realizzazione simulata in circa 3 settimane'],
  laguna: ['Serie limitata', '2 esemplari nello scenario dimostrativo'],
  canaletto: ['Su ordinazione', 'Realizzazione simulata in circa 3 settimane'],
  rio: ['Su ordinazione', 'Realizzazione simulata in circa 3 settimane'],
  millefiori: ['Pezzo unico', 'Disponibilità riferita al catalogo dimostrativo'],
  fiorita: ['Serie limitata', '2 esemplari nello scenario dimostrativo'],
  giardino: ['Pezzo unico', 'Disponibilità riferita al catalogo dimostrativo'],
  zaffiro: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  marea: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  soffio: ['Su ordinazione', 'Realizzazione simulata in circa 3 settimane'],
  velluto: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  bruma: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  corallo: ['Serie limitata', '3 esemplari nello scenario dimostrativo'],
  conchiglia: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  riva: ['Su ordinazione', 'Realizzazione simulata in circa 3 settimane'],
  fanale: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  nuvola: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  tessera: ['Pezzo unico', 'Disponibilità riferita al catalogo dimostrativo'],
  stella: ['Su ordinazione', 'Realizzazione e montaggio simulati in circa 8 settimane'],
  aurora: ['Su ordinazione', 'Realizzazione e montaggio simulati in circa 6 settimane'],
  corolla: ['Su ordinazione', 'Realizzazione simulata in circa 5 settimane'],
  pioggia: ['Su ordinazione', 'Composizione su misura, circa 6 settimane'],
  campana: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  festa: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  goto: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  caraffa: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  perla: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  gabbiano: ['Pezzo unico', 'Disponibilità riferita al catalogo dimostrativo'],
  fermacarte: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  collana: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  orecchini: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
  bracciale: ['Disponibile', 'Consegna simulata in 3–5 giorni lavorativi'],
};

export function getAvailability(productId) {
  const [label, detail] = availability[productId] || [
    'Catalogo dimostrativo',
    'Disponibilità non commerciale',
  ];
  return { label, detail };
}

export const demonstrationTestimonials = [
  {
    context: 'Scenario · regalo di matrimonio',
    quote:
      'Il confronto tra dimensioni, colore e ambientazione renderebbe più semplice scegliere un oggetto importante senza vederlo dal vivo.',
  },
  {
    context: 'Scenario · nuova casa',
    quote:
      'Consegna protetta, confezione regalo e certificato sono le informazioni che ci aspetteremmo prima di acquistare un pezzo fragile online.',
  },
  {
    context: 'Scenario · interior design',
    quote:
      'La scheda tecnica e il contatto diretto permetterebbero di valutare proporzioni, tempi e possibili varianti per uno spazio specifico.',
  },
];


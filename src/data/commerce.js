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
    'Ogni pezzo viaggia in un imballaggio protettivo su misura, assicurato contro la rottura. La consegna richiede 3–5 giorni lavorativi, circa 3 settimane per i pezzi su ordinazione.',
  returns:
    'Puoi restituire i pezzi non personalizzati entro 14 giorni dalla consegna. Per i pezzi realizzati su misura valgono condizioni dedicate, concordate prima dell’ordine.',
  payment:
    'Il pagamento avviene sulla pagina protetta di Stripe: il sito non riceve né conserva i dati della carta.',
  disclosure:
    '',
};

const availability = {
  ondina: ['Su ordinazione', 'Pronto in circa 3 settimane'],
  laguna: ['Serie limitata', 'Ultimi 2 esemplari'],
  canaletto: ['Su ordinazione', 'Pronto in circa 3 settimane'],
  rio: ['Su ordinazione', 'Pronto in circa 3 settimane'],
  millefiori: ['Pezzo unico', 'Un solo esemplare disponibile'],
  fiorita: ['Serie limitata', 'Ultimi 2 esemplari'],
  giardino: ['Pezzo unico', 'Un solo esemplare disponibile'],
  zaffiro: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  marea: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  soffio: ['Su ordinazione', 'Pronto in circa 3 settimane'],
  velluto: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  bruma: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  corallo: ['Serie limitata', 'Ultimi 3 esemplari'],
  conchiglia: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  riva: ['Su ordinazione', 'Pronto in circa 3 settimane'],
  fanale: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  nuvola: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  tessera: ['Pezzo unico', 'Un solo esemplare disponibile'],
  stella: ['Su ordinazione', 'Realizzazione e montaggio in circa 8 settimane'],
  aurora: ['Su ordinazione', 'Realizzazione e montaggio in circa 6 settimane'],
  corolla: ['Su ordinazione', 'Pronto in circa 5 settimane'],
  pioggia: ['Su ordinazione', 'Composizione su misura, circa 6 settimane'],
  campana: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  festa: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  goto: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  caraffa: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  perla: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  gabbiano: ['Pezzo unico', 'Un solo esemplare disponibile'],
  fermacarte: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  collana: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  orecchini: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
  bracciale: ['Disponibile', 'Spedito in 3–5 giorni lavorativi'],
};

export function getAvailability(productId) {
  const [label, detail] = availability[productId] || [
    'Disponibile',
    'Spedito in 3–5 giorni lavorativi',
  ];
  return { label, detail };
}



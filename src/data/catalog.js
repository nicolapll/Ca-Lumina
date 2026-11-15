// Catalogo interamente dimostrativo. Prezzi condivisi dal client e dal server in centesimi.
export const products = [
 {id:'ondina',name:'Vaso Ondina',category:'Vasi',collection:'Classica',color:'Ambra',price:48000,description:'Curve morbide e costolature a spirale: la luce attraversa il vetro ambrato e ne disegna il movimento.',material:'Vetro artistico, tonalità ambra',dimensions:'28 × 20 cm',image:'/assets/ondina.webp'},
 {id:'laguna',name:'Coppa Laguna',category:'Coppe',collection:'Contemporanea',color:'Blu',price:39000,description:'Un bordo ondulato, trasparenze acquatiche e linee blu profonde. Una forma aperta che raccoglie i riflessi.',material:'Vetro artistico, azzurro e blu',dimensions:'16 × 30 cm',image:'/assets/laguna.webp'},
 {id:'canaletto',name:'Vaso Canaletto',category:'Vasi',collection:'Classica',color:'Rosso',price:56000,description:'Un profilo slanciato attraversato da filamenti rossi e ambrati, come un gesto di colore nella materia.',material:'Vetro artistico, rosso e ambra',dimensions:'35 × 16 cm',image:'/assets/canaletto.webp'},
 {id:'rio',name:'Lampada Rio',category:'Lampade',collection:'Contemporanea',color:'Ambra',price:69000,description:'Una calotta in vetro ambrato incontra una base essenziale. La luce diventa un elemento dell’abitare.',material:'Vetro artistico e metallo',dimensions:'40 × 28 cm',image:'/assets/rio.webp'},
 {id:'millefiori',name:'Vaso Millefiori',category:'Vasi',collection:'Millefiori',color:'Multicolore',price:63000,description:'Piccoli motivi floreali si incontrano su un fondo blu. Un intreccio di colori da osservare da vicino.',material:'Vetro artistico multicolore',dimensions:'30 × 22 cm',image:'/assets/millefiori.webp'},
 {id:'fiorita',name:'Coppa Fiorita',category:'Coppe',collection:'Millefiori',color:'Multicolore',price:42000,description:'Un profilo basso e ondulato raccoglie una trama di piccoli fiori. Il blu profondo lascia emergere arancio, giallo e bianco.',material:'Vetro artistico multicolore',dimensions:'14 × 31 cm',image:'/assets/fiorita.jpg'},
 {id:'giardino',name:'Sfera Giardino',category:'Sculture',collection:'Millefiori',color:'Multicolore',price:59000,description:'Una forma sferica custodisce una costellazione di murrine floreali. Un oggetto compatto che cambia a ogni punto di osservazione.',material:'Vetro artistico pieno multicolore',dimensions:'24 × 24 cm',image:'/assets/giardino.webp'},
 {id:'zaffiro',name:'Vaso Zaffiro',category:'Vasi',collection:'Contemporanea',color:'Blu',price:44000,description:'Una silhouette raccolta e costolature verticali. Il blu si fa più intenso dove il vetro incontra la luce.',material:'Vetro artistico, blu zaffiro',dimensions:'27 × 19 cm',image:'/assets/zaffiro.webp'},
 {id:'marea',name:'Coppa Marea',category:'Coppe',collection:'Classica',color:'Ambra',price:36000,description:'Un bordo libero, modellato come una piccola onda. Trasparenze color miele attraversano la forma aperta della coppa.',material:'Vetro artistico, trasparente e ambra',dimensions:'12 × 32 cm',image:'/assets/marea.webp'},
 {id:'soffio',name:'Scultura Soffio',category:'Sculture',collection:'Contemporanea',color:'Blu',price:52000,description:'Una goccia di vetro trasparente custodisce un nastro blu. Un segno verticale che cambia con la luce e il punto di osservazione.',material:'Vetro artistico, trasparente e blu',dimensions:'32 × 14 cm',image:'/assets/soffio.webp'}
];
export const productById = Object.fromEntries(products.map(p=>[p.id,p]));
export const money = cents => new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(cents/100);
export const collections=[
 {name:'Classica',image:'ondina',description:'La tradizione di Murano, senza tempo.'},
 {name:'Contemporanea',image:'laguna',description:'Forme essenziali, luce vibrante.'},
 {name:'Millefiori',image:'millefiori',description:'Colori, storia, artigianalità.'}
];

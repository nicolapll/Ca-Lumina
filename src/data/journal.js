// Journal della bottega (sul modello dello "Spacial Magazine" di Lasvit).
// Articoli brevi e utili; firme e bottega sono immaginarie come il resto del progetto.
export const articles = [
 {
  slug:'come-nasce-una-murrina',
  title:'Come nasce una murrina',
  kicker:'Tecnica',
  date:'Novembre 2026',
  author:'Lucia Boscolo, maestra delle murrine',
  image:'/assets/foto/canne-colore.jpg',
  photo:true,
  alt:'Canne di vetro colorato sul banco di una fornace di Murano',
  summary:'Un fiore grande quanto un’unghia richiede ore di lavoro. Ecco i passaggi, dalla canna colorata alla fetta.',
  body:[
   'La murrina è una piccola fetta di vetro con un disegno dentro: un fiore, una stella, un cerchio di colori. Il disegno non viene dipinto, ma costruito a strati quando il vetro è ancora morbido.',
   'Si parte da un nucleo di vetro colorato, che il maestro ricopre con altri strati di colori diversi, uno sopra l’altro. A volte il blocco viene premuto in uno stampo a stella o a fiore, così ogni strato prende quella forma.',
   'Poi arriva il momento più spettacolare: due persone afferrano il blocco caldo alle estremità e camminano in direzioni opposte. Il vetro si allunga fino a diventare una canna lunga diversi metri e sottile come una matita, ma il disegno all’interno resta identico, solo più piccolo.',
   'Una volta fredda, la canna viene tagliata a fette di pochi millimetri. Sono le murrine. Accostate una per una e fuse insieme, diventano il vaso Millefiori, la coppa Fiorita o un paio di orecchini.'
  ]
 },
 {
  slug:'come-scegliere-un-lampadario',
  title:'Come scegliere un lampadario',
  kicker:'Guida',
  date:'Ottobre 2026',
  author:'Elena Tezzan',
  image:'/assets/catalogo/aurora.webp',
  photo:false,
  alt:'Lampadario Aurora in vetro ambra con bracci e foglie soffiate',
  summary:'Misura, altezza e luce: tre regole semplici per non sbagliare, dal soggiorno alla sala da pranzo.',
  body:[
   'La prima domanda è la misura. Una regola pratica usata dagli architetti: somma lunghezza e larghezza della stanza in metri e moltiplica per dieci. Il risultato è il diametro indicativo del lampadario in centimetri. Una stanza di 5 × 4 metri, per esempio, sta bene con un lampadario di circa 90 cm.',
   'Sopra un tavolo da pranzo conta invece il tavolo: il lampadario dovrebbe essere largo circa la metà o due terzi del piano, e stare tra 75 e 90 cm sopra di esso. Così illumina chi è seduto senza abbagliarlo e senza togliere la vista dall’altra parte del tavolo.',
   'Poi lo stile. Il lampadario veneziano classico, con bracci, foglie e fiori, riempie lo spazio e sta bene in stanze alte. Le sospensioni contemporanee, come anelli o cascate di gocce, sono più leggere e funzionano anche in ambienti moderni o con soffitti bassi.',
   'Infine la luce: con il vetro di Murano conviene una lampadina calda, intorno ai 2700 K. Il vetro ambra e il cristallo la moltiplicano e la rendono più morbida.'
  ]
 },
 {
  slug:'come-curare-il-vetro-di-murano',
  title:'Come curare il vetro di Murano',
  kicker:'Consigli',
  date:'Settembre 2026',
  author:'Paolo Bertoldo, molatura e finitura',
  image:'/assets/catalogo/bruma.webp',
  photo:false,
  alt:'Vaso Bruma in vetro trasparente a bollicine',
  summary:'Acqua tiepida, sapone neutro e niente sbalzi di temperatura: poche attenzioni per un pezzo che dura generazioni.',
  body:[
   'Il vetro soffiato è più resistente di quanto sembri, ma teme due cose: gli urti e gli sbalzi di temperatura. Non passare mai un pezzo dal freddo al caldo improvviso, per esempio riempiendo di acqua bollente un vaso appena tolto da una stanza fredda.',
   'Per pulirlo basta acqua tiepida, poco sapone neutro e un panno morbido che non lasci pelucchi. Evita spugne abrasive e detersivi aggressivi, che col tempo possono opacizzare la superficie.',
   'La lavastoviglie va bene solo per i bicchieri di uso quotidiano, con un programma delicato. I pezzi con oro, murrine o decori applicati vanno sempre lavati a mano.',
   'Se in un vaso si forma il calcare, riempilo di acqua tiepida con un po’ di aceto bianco, lascialo riposare qualche ora e poi sciacqua. Per asciugare, un panno di microfibra: il vetro tornerà brillante come appena uscito dalla fornace.'
  ]
 }
];

export const articleBySlug = Object.fromEntries(articles.map(article=>[article.slug,article]));

// Progetti su misura immaginari: raccontano come la bottega lavora con hotel, case e negozi.
export const projectCategories = ['Ospitalità', 'Residenziale', 'Retail'];

export const projects = [
  {
    id: 'locanda-canal-grande',
    title: 'Una locanda sul Canal Grande',
    category: 'Ospitalità',
    city: 'Venezia',
    year: '2025',
    image: '/assets/laguna-ambiente.webp',
    summary:
      'Dodici camere affacciate sull’acqua. I proprietari volevano che ogni ospite trovasse in stanza un pezzo di Murano, non un souvenir.',
    work: '32 coppe Laguna in due toni di blu e 6 lampade Rio per la reception, con la base in ottone brunito come le maniglie delle porte.',
    pieces: ['laguna', 'laguna-smeraldo', 'rio'],
  },
  {
    id: 'casa-lago-como',
    title: 'Una libreria sul lago',
    category: 'Residenziale',
    city: 'Como',
    year: '2024',
    image: '/assets/zaffiro-ambiente.webp',
    summary:
      'Una coppia di collezionisti cercava qualcosa che spezzasse i dorsi dei libri senza rubare la scena alla vista sul lago.',
    work: 'Nove vasi Zaffiro in blu, smeraldo e ametista, alternati sugli scaffali: stessa forma, tre colori, come una piccola scala cromatica.',
    pieces: ['zaffiro', 'zaffiro-smeraldo', 'zaffiro-ametista'],
  },
  {
    id: 'osteria-brera',
    title: 'Un’osteria in Brera',
    category: 'Ospitalità',
    city: 'Milano',
    year: '2025',
    image: '/assets/marea-rubino-ambiente.webp',
    summary:
      'Diciotto tavoli di legno scuro e una cucina veneziana. Lo chef voleva un centrotavola che di sera prendesse il colore del vino.',
    work: '18 coppe Marea in vetro rubino all’oro, abbastanza basse da non coprire lo sguardo tra chi siede uno di fronte all’altro.',
    pieces: ['marea-rubino', 'marea'],
  },
  {
    id: 'boutique-marais',
    title: 'Una vetrina nel Marais',
    category: 'Retail',
    city: 'Parigi',
    year: '2024',
    image: '/assets/soffio-ambiente.webp',
    summary:
      'Una boutique di profumi artigianali cercava un elemento che desse luce alla vetrina anche nelle giornate grigie.',
    work: 'Cinque sculture Soffio in cristallo, blu e ambra su piedistalli di pietra, e una sfera Giardino al centro del bancone.',
    pieces: ['soffio', 'soffio-ambra', 'giardino'],
  },
  {
    id: 'appartamento-dorsoduro',
    title: 'Un appartamento a Dorsoduro',
    category: 'Residenziale',
    city: 'Venezia',
    year: '2023',
    image: '/assets/millefiori-ambiente.webp',
    summary:
      'Una casa con le travi a vista e le pareti bianche. La proprietaria voleva colore, ma solo in pochi punti scelti.',
    work: 'Un vaso Millefiori in ingresso, due coppe Fiorita in soggiorno e una sfera Giardino nello studio: le stesse murrine in tre stanze.',
    pieces: ['millefiori', 'fiorita', 'giardino'],
  },
  {
    id: 'spa-colli-asolani',
    title: 'Una spa tra i colli',
    category: 'Ospitalità',
    city: 'Asolo',
    year: '2026',
    image: '/assets/ondina-acquamare-ambiente.webp',
    summary:
      'Un hotel termale voleva un colore che desse fresco ai corridoi di pietra calda, senza diventare freddo.',
    work: '14 vasi Ondina in acquamare lungo i corridoi e nelle sale relax, con due pezzi in ambra all’ingresso per accogliere gli ospiti.',
    pieces: ['ondina-acquamare', 'ondina'],
  },
];

// Le fasi di un lavoro su misura, dalla prima telefonata alla consegna.
export const bespokeSteps = [
  ['Il primo incontro', 'Ci racconti lo spazio, la luce e chi lo vivrà. Bastano qualche foto e le misure.'],
  ['I campioni', 'In fornace soffiamo piccoli campioni di colore e forma, da vedere dal vivo o in videochiamata.'],
  ['La fornace', 'I maestri realizzano i pezzi uno a uno. Per una serie servono in genere dalle quattro alle otto settimane.'],
  ['La posa', 'Imballiamo ogni pezzo su misura e, se serve, veniamo noi a sistemarlo sul posto.'],
];

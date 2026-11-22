import {useEffect,useState} from 'react';
import {Header} from '../components/Header.jsx';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,MessageCircle} from 'lucide-react';
import {ButtonLink,ProductCard,Photo} from '../components/UI.jsx';
import {products,collections,money} from '../data/catalog.js';

const featured=products.find(product=>product.id==='ondina');
const selectedIds=['laguna','rio','millefiori','soffio'];
const selectedProducts=selectedIds.map(id=>products.find(product=>product.id===id)).filter(Boolean);
const collectionStories=[
 {number:'01',name:'Classica',slug:'classica',image:'/assets/ondina.webp',kicker:'ORIGINE E CALORE',manifesto:'La memoria del vetro muranese incontra forme capaci di attraversare il tempo.',description:'Curve morbide, tonalità ambrate e proporzioni armoniose. Una collezione pensata per portare nello spazio una luce calda e riconoscibile.',facts:[['Atmosfera','Calda e senza tempo'],['Colori','Ambra, miele e rosso'],['Da regalare a','Chi ama la tradizione e i colori caldi']],prompt:'Cerco una creazione classica dai colori caldi'},
 {number:'02',name:'Contemporanea',slug:'contemporanea',image:'/assets/laguna.webp',kicker:'FORMA E RIFLESSO',manifesto:'Linee essenziali e trasparenze profonde raccontano il vetro con uno sguardo attuale.',description:'Profili liberi, blu acquatici e contrasti netti. Oggetti scultorei che cambiano insieme alla luce e al punto di osservazione.',facts:[['Atmosfera','Essenziale e luminosa'],['Colori','Blu, azzurro e trasparente'],['Da regalare a','Chi ha una casa moderna e minimale']],prompt:'Cerco una creazione contemporanea blu e minimale'},
 {number:'03',name:'Millefiori',slug:'millefiori',image:'/assets/millefiori.webp',kicker:'COLORE E RACCONTO',manifesto:'Una costellazione di piccoli motivi trasforma la superficie in un paesaggio da osservare.',description:'Il colore diventa materia e memoria. Ogni dettaglio invita ad avvicinarsi e rende la creazione un centro visivo dello spazio.',facts:[['Atmosfera','Vivace e collezionistica'],['Colori','Blu, arancio e multicolore'],['Da regalare a','Chi ama il colore e i pezzi da collezione']],prompt:'Cerco una creazione Millefiori ricca di colore'}
];

function openConcierge(prompt=''){
 window.dispatchEvent(new CustomEvent('calumina:open-chat',{detail:{prompt}}));
}

function useEditorialReveal(scope){
 useEffect(()=>{
  const elements=[...document.querySelectorAll(scope+' [data-reveal]')];
  if(!elements.length)return;
  if(!('IntersectionObserver'in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){elements.forEach(element=>element.classList.add('is-visible'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.14,rootMargin:'0px 0px -6%'});
  elements.forEach(element=>observer.observe(element));
  return()=>observer.disconnect();
 },[scope]);
}

export function CollectionGrid(){return <div className="collection-grid">{collections.map(c=><Link className={'collection-card '+c.image} key={c.name} to={'/shop?collezione='+encodeURIComponent(c.name)}><Photo src={'/assets/'+c.image+'.webp'} alt={'Dettaglio della collezione '+c.name} width="600" height="600"/><div><h3>{c.name}</h3><p>{c.description}<ArrowRight size={18}/></p></div></Link>)}</div>}

export function Atelier(){return <section className="atelier"><Photo src="/assets/fornace.webp" alt="Rappresentazione della lavorazione del vetro in fornace, immagine generata" width="900" height="675"/><div className="atelier-copy"><p className="eyebrow">CHI SIAMO</p><h2>Una fornace di Murano,<br/>dal 1924</h2><p>Mauro e Laura Tezzan l’hanno fondata cento anni fa. Oggi la terza generazione soffia ancora ogni pezzo a mano.</p><ButtonLink to="/chi-siamo">Scopri la nostra storia</ButtonLink></div></section>}

function EditorialCollections(){return <div className="home-collection-mosaic">{collections.map((collection,index)=><Link className={'home-collection-card home-collection-card-'+(index+1)} key={collection.name} to={'/shop?collezione='+encodeURIComponent(collection.name)} data-reveal><Photo src={'/assets/'+collection.image+'.webp'} alt={'Collezione '+collection.name+', immagine illustrativa'} width={index===0?'1000':'700'} height={index===0?'1200':'700'}/><span className="home-collection-shade"/><span className="home-collection-number">0{index+1}</span><span className="home-collection-copy"><small>COLLEZIONE</small><strong>{collection.name}</strong><em>{collection.description}</em><span>Esplora <ArrowRight size={18}/></span></span></Link>)}</div>}

function Concierge(){const prompts=['Cerco un regalo sotto i 500 euro','Un regalo per un anniversario','Un pezzo per una casa nuova'];return <section className="home-concierge" aria-labelledby="concierge-title"><div className="home-concierge-image" data-reveal><Photo src="/assets/soffio.webp" alt="Scultura Soffio in vetro trasparente e blu, immagine illustrativa" width="900" height="1100"/><span>UN CONSIGLIO<br/>DALLA BOTTEGA</span></div><div className="home-concierge-copy" data-reveal><div className="home-concierge-icon"><MessageCircle size={23}/></div><p className="eyebrow">ASSISTENTE CA’ LUMINA</p><h2 id="concierge-title">Non sai cosa scegliere?<br/>Chiedi a noi.</h2><p>Dicci per chi è il regalo, l’occasione e il budget. L’assistente ti propone i pezzi più adatti del catalogo, come farebbe un commesso in bottega.</p><div className="home-concierge-prompts" aria-label="Domande suggerite">{prompts.map(prompt=><button key={prompt} onClick={()=>openConcierge(prompt)}>{prompt}<ArrowRight size={16}/></button>)}</div><button className="button home-concierge-button" onClick={()=>openConcierge()}>Parla con l’assistente<MessageCircle size={18}/></button><small>Assistente del catalogo dimostrativo · non gestisce pagamenti</small></div></section>}

export function Home(){
 const[photoReady,setPhotoReady]=useState(false);
 const[solid,setSolid]=useState(false);
 useEditorialReveal('.home-v2');
 // Header trasparente sopra la foto; appena si scorre oltre la sentinella diventa pieno (senza listener di scroll).
 useEffect(()=>{
  const sentinel=document.getElementById('home-top-sentinel');
  if(!sentinel||!('IntersectionObserver'in window)){setSolid(true);return}
  const observer=new IntersectionObserver(([entry])=>setSolid(!entry.isIntersecting),{threshold:0});
  observer.observe(sentinel);
  return()=>observer.disconnect();
 },[]);
 return <div className="home-v2">
  <Header immersive solid={solid}/>
  <section className="hero immersive-hero home-hero" aria-label="Vetri di Murano">
   <div id="home-top-sentinel" className="home-top-sentinel" aria-hidden="true"/>
   <picture className={'hero-picture'+(photoReady?' photo-ready':'')}><source media="(max-aspect-ratio: 1/1)" srcSet="/assets/hero-portrait.webp"/><img src="/assets/hero-immersive.webp" alt="Vaso ambrato sulla laguna, immagine illustrativa generata" className="hero-image" width="1536" height="1024" fetchPriority="high" onLoad={()=>setPhotoReady(true)}/></picture>
   <div className="hero-content"><p className="eyebrow">VETRI DI MURANO · DAL 1924</p><h1>Un regalo<span className="hero-title-continuation"> che resta.</span></h1><p className="hero-description">Vasi, coppe e lampade soffiati a mano<br className="desktop-break"/> nella nostra fornace di Murano.<br className="desktop-break"/> In confezione regalo, con certificato fac-simile.</p><div className="hero-buttons"><ButtonLink to="/shop">Trova il regalo</ButtonLink><ButtonLink to="/chi-siamo" secondary>Come nasce un pezzo</ButtonLink></div></div>
   <a className="home-scroll-cue" href="#materia"><span>SCOPRI LA BOTTEGA</span><ArrowDown size={18}/></a>
  </section>

  <section className="home-bridge" id="materia" aria-labelledby="bridge-title"><div className="home-bridge-inner" data-reveal><p className="eyebrow">CA’ LUMINA · MURANO</p><h2 id="bridge-title">Nessun pezzo è uguale<br/><em>a un altro.</em></h2><p>Ogni creazione la soffia a mano un maestro vetraio, in 4–12 ore di lavoro. Piccole bolle e lievi variazioni di colore sono la sua firma: è così che riconosci il vero vetro di Murano.</p></div></section>

  <section className="home-material" aria-labelledby="material-title"><div className="home-material-inner"><div className="home-material-visual" data-reveal><Photo src="/assets/fornace.webp" alt="Maestro vetraio al lavoro nella fornace, immagine illustrativa generata" width="1100" height="1400"/><span className="home-material-caption">La fornace Tezzan<br/>Murano, circa 1.100 °C</span></div><div className="home-material-copy" data-reveal><p className="eyebrow">DALLA FORNACE A CASA TUA</p><h2 id="material-title">Pensato<br/>per chi regala.</h2><p className="home-material-intro">Scegliere un regalo importante online richiede fiducia. Nel nostro scenario commerciale ogni pezzo Ca’ Lumina è accompagnato da tutto ciò che servirebbe per consegnarlo senza pensieri.</p><ol><li><span>01</span><div><strong>Fatto a mano</strong><p>Soffiato e rifinito nella nostra fornace di Murano, con la tecnica indicata in ogni scheda.</p></div></li><li><span>02</span><div><strong>Pronto da regalare</strong><p>Scatola regalo, biglietto con il tuo messaggio e certificato di autenticità fac-simile.</p></div></li><li><span>03</span><div><strong>Arriva intatto</strong><p>Imballaggio protettivo su misura e spedizione assicurata simulata contro la rottura.</p></div></li></ol><Link className="home-line-link" to="/chi-siamo">Conosci la famiglia Tezzan<ArrowRight size={18}/></Link></div></div></section>

  <section className="home-collections" aria-labelledby="collections-title"><div className="home-section-heading" data-reveal><div><p className="eyebrow">TRE STILI, PER OGNI CASA</p><h2 id="collections-title">Le collezioni</h2></div><p>Classica per chi ama i colori caldi,<br/>Contemporanea per gli interni moderni, Millefiori per chi vuole colore.</p></div><EditorialCollections/></section>

  <section className="home-featured" aria-labelledby="featured-title"><div className="home-featured-copy" data-reveal><p className="eyebrow">OPERA IN PRIMO PIANO · COLLEZIONE CLASSICA</p><h2 id="featured-title">{featured.name}</h2><p className="home-featured-lead">{featured.description}</p><dl><div><dt>Materia</dt><dd>{featured.material}</dd></div><div><dt>Dimensioni</dt><dd>{featured.dimensions}</dd></div><div><dt>Prezzo dimostrativo</dt><dd>{money(featured.price)}</dd></div></dl><ButtonLink to={'/prodotto/'+featured.id}>Scopri la creazione</ButtonLink></div><Link className="home-featured-image" to={'/prodotto/'+featured.id} aria-label={'Scopri '+featured.name} data-reveal><Photo src={featured.image} alt={featured.name+' in vetro ambrato, immagine illustrativa'} width="1100" height="1100"/><span>ON<br/>DI<br/>NA</span></Link></section>

  <Concierge/>

  <section className="home-selected" aria-labelledby="selected-title"><div className="home-section-heading" data-reveal><div><p className="eyebrow">I PIÙ SCELTI PER UN REGALO</p><h2 id="selected-title">Idee regalo</h2></div><Link className="home-line-link" to="/shop">Vai allo shop<ArrowRight size={18}/></Link></div><div className="products-grid four" data-reveal>{selectedProducts.map(product=><ProductCard key={product.id} product={product}/>)}</div></section>

  <section className="home-origin" aria-labelledby="origin-title"><Photo src="/assets/hero.webp" alt="Luce ambrata sulla laguna, immagine generata" width="1600" height="1000"/><span className="home-origin-shade"/><div className="home-origin-copy" data-reveal><p className="eyebrow">MURANO · VENEZIA</p><h2 id="origin-title">Tre generazioni<br/>nella stessa fornace.</h2><p>Nel 1924 Mauro e Laura Tezzan aprono una piccola bottega a Murano. Cento anni dopo, la famiglia lavora ancora il vetro con le stesse mani e la stessa cura.</p><ButtonLink to="/chi-siamo" secondary>La nostra storia</ButtonLink></div></section>

  <section className="home-final" aria-labelledby="final-title" data-reveal><p className="eyebrow">UN REGALO CHE RESTA</p><h2 id="final-title">Un oggetto da tramandare,<br/>non da dimenticare in un cassetto.</h2><div><ButtonLink to="/shop">Esplora lo shop</ButtonLink><button className="home-line-link" onClick={()=>openConcierge()}>Chiedi all’assistente<MessageCircle size={17}/></button></div></section>
 </div>
}

function CollectionChapter({story,index}){return <article className={'collection-chapter collection-chapter-'+story.slug+(index%2?' collection-chapter-reverse':'')} id={'collezione-'+story.slug} aria-labelledby={'title-'+story.slug}><Link className="collection-chapter-visual" to={'/shop?collezione='+encodeURIComponent(story.name)} aria-label={'Esplora la collezione '+story.name}><Photo src={story.image} alt={'Dettaglio della collezione '+story.name+', immagine illustrativa'} width="1200" height="1200" eager={index===0}/><span>{story.number}</span></Link><div className="collection-chapter-copy" data-reveal><p className="eyebrow">{story.kicker}</p><h2 id={'title-'+story.slug}>{story.name}</h2><p className="collection-chapter-manifesto">{story.manifesto}</p><p className="collection-chapter-description">{story.description}</p><dl>{story.facts.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl><Link className="collection-chapter-link" to={'/shop?collezione='+encodeURIComponent(story.name)}>Esplora la collezione<ArrowRight size={18}/></Link></div></article>}

function CollectionGuide(){return <section className="collections-guide" aria-labelledby="collection-guide-title"><div className="collections-guide-inner" data-reveal><div><p className="eyebrow">ASSISTENTE CA’ LUMINA</p><h2 id="collection-guide-title">Non conosci i gusti<br/>di chi lo riceve?</h2><p>Descrivici la sua casa o i colori che ama. L’assistente ti indica la collezione e il pezzo più adatti.</p><ButtonLink to="/shop">Esplora tutte le opere</ButtonLink></div><div className="collections-guide-prompts" aria-label="Domande suggerite per l’assistente">{collectionStories.map(story=><button key={story.name} onClick={()=>openConcierge(story.prompt)}><span><small>{story.number}</small>{story.prompt}</span><MessageCircle size={18}/></button>)}</div></div></section>}

export function Collections(){useEditorialReveal('.collections-v2');return <div className="collections-v2"><header className="collections-intro"><p className="eyebrow">VETRI DI MURANO · TRE COLLEZIONI</p><div className="collections-intro-heading"><h1>Tre collezioni.<br/><em>Uno stile per ogni casa.</em></h1><p>Prima di scegliere un regalo, pensa a dove andrà: una casa calda e tradizionale, un interno moderno, un ambiente pieno di colore. Ogni collezione nasce per uno di questi spazi.</p></div><nav className="collections-index" aria-label="Indice delle collezioni">{collectionStories.map(story=><a key={story.name} href={'#collezione-'+story.slug}><small>{story.number}</small><span>{story.name}</span><ArrowDown size={16}/></a>)}</nav></header><div className="collection-chapters">{collectionStories.map((story,index)=><CollectionChapter key={story.name} story={story} index={index}/>)}</div><CollectionGuide/></div>}

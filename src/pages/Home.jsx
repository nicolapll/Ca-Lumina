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
 {number:'01',name:'Classica',slug:'classica',image:'/assets/ondina.webp',kicker:'ORIGINE E CALORE',manifesto:'La memoria del vetro muranese incontra forme capaci di attraversare il tempo.',description:'Curve morbide, tonalità ambrate e proporzioni armoniose. Una collezione pensata per portare nello spazio una luce calda e riconoscibile.',facts:[['Atmosfera','Calda e senza tempo'],['Colori','Ambra, miele e rosso'],['Ideale per','Spazi accoglienti e raffinati']],prompt:'Cerco una creazione classica dai colori caldi'},
 {number:'02',name:'Contemporanea',slug:'contemporanea',image:'/assets/laguna.webp',kicker:'FORMA E RIFLESSO',manifesto:'Linee essenziali e trasparenze profonde raccontano il vetro con uno sguardo attuale.',description:'Profili liberi, blu acquatici e contrasti netti. Oggetti scultorei che cambiano insieme alla luce e al punto di osservazione.',facts:[['Atmosfera','Essenziale e luminosa'],['Colori','Blu, azzurro e trasparente'],['Ideale per','Interni moderni e minimali']],prompt:'Cerco una creazione contemporanea blu e minimale'},
 {number:'03',name:'Millefiori',slug:'millefiori',image:'/assets/millefiori.webp',kicker:'COLORE E RACCONTO',manifesto:'Una costellazione di piccoli motivi trasforma la superficie in un paesaggio da osservare.',description:'Il colore diventa materia e memoria. Ogni dettaglio invita ad avvicinarsi e rende la creazione un centro visivo dello spazio.',facts:[['Atmosfera','Vivace e collezionistica'],['Colori','Blu, arancio e multicolore'],['Ideale per','Ambienti espressivi e personali']],prompt:'Cerco una creazione Millefiori ricca di colore'}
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

export function Atelier(){return <section className="atelier"><Photo src="/assets/fornace.webp" alt="Rappresentazione della lavorazione del vetro in fornace, immagine generata" width="900" height="675"/><div className="atelier-copy"><p className="eyebrow">CHI SIAMO</p><h2>Un atelier di Murano,<br/>dagli anni ’20</h2><p>Custodiamo l’arte del vetro e la portiamo nel presente. Una storia muranese che incontra lo sguardo del design contemporaneo.</p><ButtonLink to="/chi-siamo">Scopri la nostra storia</ButtonLink></div></section>}

function EditorialCollections(){return <div className="home-collection-mosaic">{collections.map((collection,index)=><Link className={'home-collection-card home-collection-card-'+(index+1)} key={collection.name} to={'/shop?collezione='+encodeURIComponent(collection.name)} data-reveal><Photo src={'/assets/'+collection.image+'.webp'} alt={'Collezione '+collection.name+', immagine illustrativa'} width={index===0?'1000':'700'} height={index===0?'1200':'700'}/><span className="home-collection-shade"/><span className="home-collection-number">0{index+1}</span><span className="home-collection-copy"><small>COLLEZIONE</small><strong>{collection.name}</strong><em>{collection.description}</em><span>Esplora <ArrowRight size={18}/></span></span></Link>)}</div>}

function Concierge(){const prompts=['Cerco un regalo sotto i 500 euro','Mostrami una creazione blu','Quale collezione fa per me?'];return <section className="home-concierge" aria-labelledby="concierge-title"><div className="home-concierge-image" data-reveal><Photo src="/assets/soffio.webp" alt="Scultura Soffio in vetro trasparente e blu, immagine illustrativa" width="900" height="1100"/><span>UN DIALOGO TRA<br/>LUCE E DESIDERIO</span></div><div className="home-concierge-copy" data-reveal><div className="home-concierge-icon"><MessageCircle size={23}/></div><p className="eyebrow">ASSISTENTE CA’ LUMINA</p><h2 id="concierge-title">La creazione giusta<br/>comincia da una domanda.</h2><p>Raccontaci un colore, uno spazio o l’occasione che hai in mente. Il nostro assistente ti accompagna tra forme, collezioni e materiali del catalogo.</p><div className="home-concierge-prompts" aria-label="Domande suggerite">{prompts.map(prompt=><button key={prompt} onClick={()=>openConcierge(prompt)}>{prompt}<ArrowRight size={16}/></button>)}</div><button className="button home-concierge-button" onClick={()=>openConcierge()}>Parla con l’assistente<MessageCircle size={18}/></button><small>Assistente del catalogo dimostrativo · non gestisce pagamenti</small></div></section>}

export function Home(){
 const[photoReady,setPhotoReady]=useState(false);
 useEditorialReveal('.home-v2');
 return <div className="home-v2">
  <section className="hero immersive-hero home-hero" aria-label="Vetri di Murano">
   <Header immersive/>
   <picture className={'hero-picture'+(photoReady?' photo-ready':'')}><source media="(max-aspect-ratio: 1/1)" srcSet="/assets/hero-portrait.webp"/><img src="/assets/hero-immersive.webp" alt="Vaso ambrato sulla laguna, immagine illustrativa generata" className="hero-image" width="1536" height="1024" fetchPriority="high" onLoad={()=>setPhotoReady(true)}/></picture>
   <div className="hero-content"><p className="eyebrow">VETRI DI MURANO</p><h1>L’arte del vetro<span className="hero-title-continuation"> nel cuore di Murano</span></h1><p className="hero-description">Opere in vetro artistico,<br className="desktop-break"/> tra tradizione secolare<br className="desktop-break"/> e visione contemporanea.</p><div className="hero-buttons"><ButtonLink to="/shop">Esplora le creazioni</ButtonLink><ButtonLink to="/chi-siamo" secondary>La nostra storia</ButtonLink></div></div>
   <a className="home-scroll-cue" href="#materia"><span>ENTRA NELLA MATERIA</span><ArrowDown size={18}/></a>
  </section>

  <section className="home-bridge" id="materia" aria-labelledby="bridge-title"><div className="home-bridge-inner" data-reveal><p className="eyebrow">CA’ LUMINA · MURANO</p><h2 id="bridge-title">La luce non si posa sul vetro.<br/><em>Lo attraversa.</em></h2><p>Una materia viva, modellata dal fuoco e dal gesto. Le nostre collezioni immaginarie raccontano l’incontro tra memoria muranese e sensibilità contemporanea.</p></div></section>

  <section className="home-material" aria-labelledby="material-title"><div className="home-material-inner"><div className="home-material-visual" data-reveal><Photo src="/assets/fornace.webp" alt="Il gesto della lavorazione del vetro in fornace, rappresentazione generata" width="1100" height="1400"/><span className="home-material-caption">Il gesto e la materia<br/>Rappresentazione illustrativa</span></div><div className="home-material-copy" data-reveal><p className="eyebrow">DAL FUOCO ALLA FORMA</p><h2 id="material-title">Ogni creazione<br/>trattiene un istante<br/>di luce.</h2><p className="home-material-intro">Il vetro nasce dal movimento. Cambia con il punto di osservazione, raccoglie i riflessi e restituisce allo spazio un colore sempre diverso.</p><ol><li><span>01</span><div><strong>Materia</strong><p>Trasparenze, spessori e pigmenti costruiscono la profondità.</p></div></li><li><span>02</span><div><strong>Gesto</strong><p>La forma conserva l’energia del processo e la rende visibile.</p></div></li><li><span>03</span><div><strong>Luce</strong><p>Ogni oggetto cambia durante il giorno e vive insieme all’ambiente.</p></div></li></ol><Link className="home-line-link" to="/chi-siamo">Conosci la nostra storia<ArrowRight size={18}/></Link></div></div></section>

  <section className="home-collections" aria-labelledby="collections-title"><div className="home-section-heading" data-reveal><div><p className="eyebrow">TRE MODI DI LEGGERE LA MATERIA</p><h2 id="collections-title">Le collezioni</h2></div><p>Tradizione, essenzialità e colore.<br/>Tre linguaggi, una sola luce.</p></div><EditorialCollections/></section>

  <section className="home-featured" aria-labelledby="featured-title"><div className="home-featured-copy" data-reveal><p className="eyebrow">OPERA IN PRIMO PIANO · COLLEZIONE CLASSICA</p><h2 id="featured-title">{featured.name}</h2><p className="home-featured-lead">{featured.description}</p><dl><div><dt>Materia</dt><dd>{featured.material}</dd></div><div><dt>Dimensioni</dt><dd>{featured.dimensions}</dd></div><div><dt>Prezzo dimostrativo</dt><dd>{money(featured.price)}</dd></div></dl><ButtonLink to={'/prodotto/'+featured.id}>Scopri la creazione</ButtonLink></div><Link className="home-featured-image" to={'/prodotto/'+featured.id} aria-label={'Scopri '+featured.name} data-reveal><Photo src={featured.image} alt={featured.name+' in vetro ambrato, immagine illustrativa'} width="1100" height="1100"/><span>ON<br/>DI<br/>NA</span></Link></section>

  <Concierge/>

  <section className="home-selected" aria-labelledby="selected-title"><div className="home-section-heading" data-reveal><div><p className="eyebrow">UNA CURA DI FORME E RIFLESSI</p><h2 id="selected-title">Opere selezionate</h2></div><Link className="home-line-link" to="/shop">Vai allo shop<ArrowRight size={18}/></Link></div><div className="products-grid four" data-reveal>{selectedProducts.map(product=><ProductCard key={product.id} product={product}/>)}</div></section>

  <section className="home-origin" aria-labelledby="origin-title"><Photo src="/assets/hero.webp" alt="Luce ambrata sulla laguna, immagine generata" width="1600" height="1000"/><span className="home-origin-shade"/><div className="home-origin-copy" data-reveal><p className="eyebrow">MURANO · VENEZIA</p><h2 id="origin-title">Un luogo d’acqua,<br/>fuoco e memoria.</h2><p>Ca’ Lumina nasce come maison immaginaria per raccontare il vetro artistico attraverso una prospettiva contemporanea.</p><ButtonLink to="/chi-siamo" secondary>Entra nel racconto</ButtonLink></div></section>

  <section className="home-final" aria-labelledby="final-title" data-reveal><p className="eyebrow">TROVA LA TUA FORMA DI LUCE</p><h2 id="final-title">Una creazione può cambiare<br/>il modo in cui abiti uno spazio.</h2><div><ButtonLink to="/shop">Esplora lo shop</ButtonLink><button className="home-line-link" onClick={()=>openConcierge()}>Chiedi all’assistente<MessageCircle size={17}/></button></div></section>
 </div>
}

function CollectionChapter({story,index}){return <article className={'collection-chapter collection-chapter-'+story.slug+(index%2?' collection-chapter-reverse':'')} id={'collezione-'+story.slug} aria-labelledby={'title-'+story.slug}><Link className="collection-chapter-visual" to={'/shop?collezione='+encodeURIComponent(story.name)} aria-label={'Esplora la collezione '+story.name}><Photo src={story.image} alt={'Dettaglio della collezione '+story.name+', immagine illustrativa'} width="1200" height="1200" eager={index===0}/><span>{story.number}</span></Link><div className="collection-chapter-copy" data-reveal><p className="eyebrow">{story.kicker}</p><h2 id={'title-'+story.slug}>{story.name}</h2><p className="collection-chapter-manifesto">{story.manifesto}</p><p className="collection-chapter-description">{story.description}</p><dl>{story.facts.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl><Link className="collection-chapter-link" to={'/shop?collezione='+encodeURIComponent(story.name)}>Esplora la collezione<ArrowRight size={18}/></Link></div></article>}

function CollectionGuide(){return <section className="collections-guide" aria-labelledby="collection-guide-title"><div className="collections-guide-inner" data-reveal><div><p className="eyebrow">ASSISTENTE CA’ LUMINA</p><h2 id="collection-guide-title">Quale linguaggio<br/>parla al tuo spazio?</h2><p>Raccontaci l’atmosfera, i colori o l’ambiente che hai in mente. L’assistente può orientarti tra le tre collezioni del catalogo.</p><ButtonLink to="/shop">Esplora tutte le opere</ButtonLink></div><div className="collections-guide-prompts" aria-label="Domande suggerite per l’assistente">{collectionStories.map(story=><button key={story.name} onClick={()=>openConcierge(story.prompt)}><span><small>{story.number}</small>{story.prompt}</span><MessageCircle size={18}/></button>)}</div></div></section>}

export function Collections(){useEditorialReveal('.collections-v2');return <div className="collections-v2"><header className="collections-intro"><p className="eyebrow">VETRI DI MURANO · TRE LINGUAGGI</p><div className="collections-intro-heading"><h1>Tre collezioni.<br/><em>Tre modi di abitare la luce.</em></h1><p>Tradizione, essenzialità e colore diventano tre prospettive sulla stessa materia. Scopri quella che dialoga meglio con il tuo spazio.</p></div><nav className="collections-index" aria-label="Indice delle collezioni">{collectionStories.map(story=><a key={story.name} href={'#collezione-'+story.slug}><small>{story.number}</small><span>{story.name}</span><ArrowDown size={16}/></a>)}</nav></header><div className="collection-chapters">{collectionStories.map((story,index)=><CollectionChapter key={story.name} story={story} index={index}/>)}</div><CollectionGuide/></div>}

import {useEffect,useState} from 'react';
import {Header} from '../components/Header.jsx';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,MessageCircle} from 'lucide-react';
import {ButtonLink,ProductCard,Photo} from '../components/UI.jsx';
import {products,collections,money} from '../data/catalog.js';

const featured=products.find(product=>product.id==='ondina');
const selectedIds=['laguna','rio','millefiori','soffio'];
const selectedProducts=selectedIds.map(id=>products.find(product=>product.id===id)).filter(Boolean);

function openConcierge(prompt=''){
 window.dispatchEvent(new CustomEvent('calumina:open-chat',{detail:{prompt}}));
}

function useHomeReveal(){
 useEffect(()=>{
  const elements=[...document.querySelectorAll('.home-v2 [data-reveal]')];
  if(!elements.length)return;
  if(!('IntersectionObserver'in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){elements.forEach(element=>element.classList.add('is-visible'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.14,rootMargin:'0px 0px -6%'});
  elements.forEach(element=>observer.observe(element));
  return()=>observer.disconnect();
 },[]);
}

export function CollectionGrid(){return <div className="collection-grid">{collections.map(c=><Link className={'collection-card '+c.image} key={c.name} to={'/shop?collezione='+encodeURIComponent(c.name)}><Photo src={'/assets/'+c.image+'.webp'} alt={'Dettaglio della collezione '+c.name} width="600" height="600"/><div><h3>{c.name}</h3><p>{c.description}<ArrowRight size={18}/></p></div></Link>)}</div>}

export function Atelier(){return <section className="atelier"><Photo src="/assets/fornace.webp" alt="Rappresentazione della lavorazione del vetro in fornace, immagine generata" width="900" height="675"/><div className="atelier-copy"><p className="eyebrow">CHI SIAMO</p><h2>Un atelier di Murano,<br/>dagli anni ’20</h2><p>Custodiamo l’arte del vetro e la portiamo nel presente. Una storia muranese che incontra lo sguardo del design contemporaneo.</p><ButtonLink to="/chi-siamo">Scopri la nostra storia</ButtonLink></div></section>}

function EditorialCollections(){return <div className="home-collection-mosaic">{collections.map((collection,index)=><Link className={'home-collection-card home-collection-card-'+(index+1)} key={collection.name} to={'/shop?collezione='+encodeURIComponent(collection.name)} data-reveal><Photo src={'/assets/'+collection.image+'.webp'} alt={'Collezione '+collection.name+', immagine illustrativa'} width={index===0?'1000':'700'} height={index===0?'1200':'700'}/><span className="home-collection-shade"/><span className="home-collection-number">0{index+1}</span><span className="home-collection-copy"><small>COLLEZIONE</small><strong>{collection.name}</strong><em>{collection.description}</em><span>Esplora <ArrowRight size={18}/></span></span></Link>)}</div>}

function Concierge(){const prompts=['Cerco un regalo sotto i 500 euro','Mostrami una creazione blu','Quale collezione fa per me?'];return <section className="home-concierge" aria-labelledby="concierge-title"><div className="home-concierge-image" data-reveal><Photo src="/assets/soffio.webp" alt="Scultura Soffio in vetro trasparente e blu, immagine illustrativa" width="900" height="1100"/><span>UN DIALOGO TRA<br/>LUCE E DESIDERIO</span></div><div className="home-concierge-copy" data-reveal><div className="home-concierge-icon"><MessageCircle size={23}/></div><p className="eyebrow">CONCIERGE CA’ LUMINA</p><h2 id="concierge-title">La creazione giusta<br/>comincia da una domanda.</h2><p>Raccontaci un colore, uno spazio o l’occasione che hai in mente. Il nostro assistente ti accompagna tra forme, collezioni e materiali del catalogo.</p><div className="home-concierge-prompts" aria-label="Domande suggerite">{prompts.map(prompt=><button key={prompt} onClick={()=>openConcierge(prompt)}>{prompt}<ArrowRight size={16}/></button>)}</div><button className="button home-concierge-button" onClick={()=>openConcierge()}>Parla con l’assistente<MessageCircle size={18}/></button><small>Assistente del catalogo dimostrativo · non gestisce pagamenti</small></div></section>}

export function Home(){
 const[photoReady,setPhotoReady]=useState(false);
 useHomeReveal();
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

  <section className="home-final" aria-labelledby="final-title" data-reveal><p className="eyebrow">TROVA LA TUA FORMA DI LUCE</p><h2 id="final-title">Una creazione può cambiare<br/>il modo in cui abiti uno spazio.</h2><div><ButtonLink to="/shop">Esplora lo shop</ButtonLink><button className="home-line-link" onClick={()=>openConcierge()}>Chiedi al concierge<MessageCircle size={17}/></button></div></section>
 </div>
}

export function Collections(){return <div className="container page"><p className="eyebrow">VETRI DI MURANO</p><h1>Le nostre Collezioni</h1><p className="intro">Tre modi di leggere la materia. Un’unica passione per il vetro.</p><CollectionGrid/><div className="section"><Atelier/></div></div>}

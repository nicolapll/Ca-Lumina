import {useEffect,useState} from 'react';
import {Header} from '../components/Header.jsx';
import {Link} from 'react-router-dom';
import {ArrowDown,ArrowRight,MessageCircle} from 'lucide-react';
import {ButtonLink,ProductCard,Photo} from '../components/UI.jsx';
import {products,collections} from '../data/catalog.js';
import {articles} from '../data/journal.js';
import {pluralArticle} from '../utils.js';
import {ArticleTile} from './Journal.jsx';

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



function Section({id,label,title,cta,to,onClick,dark=false,children}){return <section className={'lv-section'+(dark?' lv-dark':'')} id={id} aria-labelledby={id+'-title'}><div className="lv-head" data-reveal><p className="lv-label">{label}</p><h2 id={id+'-title'}>{title}</h2>{cta?(to?<Link className="button" to={to}>{cta}</Link>:<button type="button" className="button" onClick={onClick}>{cta}</button>):null}</div>{children}</section>}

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
 return <div className="home-v2 home-lv">
  <Header immersive solid={solid}/>
  <section className="hero immersive-hero home-hero" aria-label="Vetri di Murano">
   <div id="home-top-sentinel" className="home-top-sentinel" aria-hidden="true"/>
   <picture className={'hero-picture'+(photoReady?' photo-ready':'')}><img src="/assets/foto/maestro-soffia.jpg" alt="Un maestro vetraio di Murano soffia nella canna per dare forma al vetro incandescente" className="hero-image" width="1920" height="1253" fetchPriority="high" onLoad={()=>setPhotoReady(true)}/></picture>
   <span className="hero-shade" aria-hidden="true"/>
   <div className="hero-content"><p className="eyebrow">FORNACE TEZZAN · MURANO, DAL 1924</p><h1>Ogni pezzo nasce<span className="hero-title-continuation"> da un respiro.</span></h1><div className="hero-buttons"><Link className="button" to="/shop">Scopri le creazioni</Link></div></div>
   <a className="home-scroll-cue" href="#collezioni"><span>SCOPRI LA BOTTEGA</span><ArrowDown size={18}/></a>
  </section>

  <Section id="collezioni" label="LE COLLEZIONI" title="Tre generazioni, tre stili" cta="Tutte le collezioni" to="/collezioni">
   <div className="lv-tiles lv-tiles-3">{collections.map((collection,index)=><Link className="lv-tile lv-tile-light" key={collection.name} to={'/shop?collezione='+encodeURIComponent(collection.name)} data-reveal><span className="lv-tile-copy"><strong>{collection.name}</strong><small>{['Dal 1924','Dal 1989','Dal 1958'][index]} · {collection.description}</small></span><Photo src={'/assets/'+collection.image+'.webp'} alt={'Collezione '+collection.name} width="700" height="700"/></Link>)}</div>
  </Section>

  <Section id="fornace" label="LA FORNACE" title="Cento anni nella stessa fornace" cta="La nostra storia" to="/chi-siamo">
   <div className="lv-tiles lv-tiles-2">
    <Link className="lv-tile lv-tile-photo" to="/chi-siamo#processo" data-reveal><Photo src="/assets/foto/fornace-bocca.jpg" alt="La bocca del forno di una fornace di Murano, con il vetro fuso che brilla all’interno" width="1300" height="975"/><span className="lv-tile-copy"><strong>Il forno a 1.100 gradi</strong><small>Il vetro ha pochi minuti prima di indurirsi</small></span></Link>
    <Link className="lv-tile lv-tile-photo" to="/chi-siamo#storia" data-reveal><Photo src="/assets/foto/murano-canal-grande.jpg" alt="Il Canal Grande di Murano al tramonto, con le case affacciate sull’acqua" width="1920" height="1280"/><span className="lv-tile-copy"><strong>Murano, dal 1924</strong><small>Tre generazioni della famiglia Tezzan</small></span></Link>
   </div>
  </Section>

  <Section id="regali" label="IDEE REGALO" title="I pezzi più scelti" cta="Tutto lo shop" to="/shop">
   <div className="products-grid four" data-reveal>{selectedProducts.map(product=><ProductCard key={product.id} product={product}/>)}</div>
  </Section>

  <Section id="journal-home" label="JOURNAL" title="Dalla fornace" cta="Tutti gli articoli" to="/journal">
   <div className="lv-tiles lv-tiles-3" data-reveal>{articles.slice(0,3).map(article=><ArticleTile key={article.slug} article={article}/>)}</div>
  </Section>

  <section className="lv-section lv-dark lv-manifesto" aria-labelledby="manifesto-title">
   <div className="lv-manifesto-inner" data-reveal>
    <p className="lv-label">DALLA BOTTEGA</p>
    <h2 id="manifesto-title" className="sr-only">Nessun pezzo è uguale a un altro</h2>
    <p className="lv-manifesto-text">Nessun pezzo è uguale a un altro. Il maestro gira, soffia e stringe il vetro finché prende forma: una bolla, una riga più spessa, un colore che sfuma. È lì che si vede la mano. Ogni pezzo è firmato sul fondo, arriva con il suo certificato numerato e in una scatola pronta da regalare.</p>
    <div className="lv-manifesto-actions"><button type="button" className="button" onClick={()=>openConcierge()}>Chiedi all’assistente</button><Link className="button" to="/contatti?percorso=su-misura&profilo=private#scrivici">Un pezzo su misura</Link></div>
   </div>
  </section>
 </div>
}

function CollectionChapter({story,index}){const family=products.filter(p=>p.collection===story.name);return <article className={'collection-chapter collection-chapter-'+story.slug+(index%2?' collection-chapter-reverse':'')} id={'collezione-'+story.slug} aria-labelledby={'title-'+story.slug}><Link className="collection-chapter-visual" to={'/shop?collezione='+encodeURIComponent(story.name)} aria-label={'Esplora la collezione '+story.name}><Photo src={story.image} alt={'Dettaglio della collezione '+story.name} width="1200" height="1200" eager={index===0}/><span>{story.number}</span></Link><div className="collection-chapter-copy" data-reveal><p className="eyebrow">{story.kicker}</p><h2 id={'title-'+story.slug}>{story.name}</h2><p className="collection-chapter-manifesto">{story.manifesto}</p><p className="collection-chapter-description">{story.description}</p><dl>{story.facts.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl><Link className="button" to={'/shop?collezione='+encodeURIComponent(story.name)}>{family.length===1?'Vedi 1 pezzo':`Tutti ${pluralArticle(family.length)} ${family.length} pezzi`}</Link></div><div className="collection-chapter-family lv-family-row">{family.slice(0,8).map(p=><ProductCard key={p.id} product={p} label={p.category}/>)}</div></article>}

function CollectionGuide(){return <section className="collections-guide" aria-labelledby="collection-guide-title"><div className="collections-guide-inner" data-reveal><div><p className="eyebrow">ASSISTENTE CA’ LUMINA</p><h2 id="collection-guide-title">Non conosci i gusti<br/>di chi lo riceve?</h2><p>Descrivici la sua casa o i colori che ama. L’assistente ti indica la collezione e il pezzo più adatti.</p><ButtonLink to="/shop">Esplora tutte le opere</ButtonLink></div><div className="collections-guide-prompts" aria-label="Domande suggerite per l’assistente">{collectionStories.map(story=><button key={story.name} onClick={()=>openConcierge(story.prompt)}><span><small>{story.number}</small>{story.prompt}</span><MessageCircle size={18}/></button>)}</div></div></section>}

export function Collections(){useEditorialReveal('.collections-v2');return <div className="collections-v2"><header className="collections-intro lv-collections-intro"><p className="lv-label">Le collezioni</p><h1>Tre generazioni, tre stili</h1><p>Classica nasce con la fornace nel 1924, Millefiori con le murrine di Giorgio Tezzan nel 1958, Contemporanea con i designer veneziani nel 1989. Ogni collezione attraversa più reparti: vasi, lampade, calici, gioielli.</p><nav className="collections-index lv-subnav" aria-label="Indice delle collezioni">{collectionStories.map(story=><a key={story.name} href={'#collezione-'+story.slug}>{story.name}</a>)}</nav></header><div className="collection-chapters">{collectionStories.map((story,index)=><CollectionChapter key={story.name} story={story} index={index}/>)}</div><CollectionGuide/></div>}

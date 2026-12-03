import {Link,useParams} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {articles,articleBySlug} from '../data/journal.js';
import {Breadcrumb,Photo,Empty} from '../components/UI.jsx';

export function ArticleTile({article}){
 return <Link className={'lv-tile '+(article.photo?'lv-tile-photo':'lv-tile-light lv-tile-article')} to={'/journal/'+article.slug}>
  {article.photo?<Photo src={article.image} alt={article.alt} width="900" height="675"/>:null}
  <span className="lv-tile-copy"><small>{article.kicker}</small><strong>{article.title}</strong></span>
  {article.photo?null:<Photo src={article.image} alt={article.alt} width="700" height="700"/>}
 </Link>;
}

export function Journal(){
 return <div className="container page lv-journal">
  <Breadcrumb items={[{label:'Journal'}]}/>
  <header className="lv-head"><p className="lv-label">Journal</p><h1>Dalla fornace</h1><p className="lv-journal-intro">Tecniche, guide e consigli scritti da chi lavora il vetro ogni giorno.</p></header>
  <div className="lv-tiles lv-tiles-3">{articles.slice(0,3).map(article=><ArticleTile key={article.slug} article={article}/>)}</div>
  <ul className="lv-journal-list">{articles.map(article=><li key={article.slug}><Link to={'/journal/'+article.slug}><small>{article.kicker} · {article.date}</small><h2>{article.title}</h2><p>{article.summary}</p><span>Leggi <ArrowRight size={15}/></span></Link></li>)}</ul>
 </div>;
}

export function Article(){
 const {slug}=useParams();
 const article=Object.hasOwn(articleBySlug,slug)?articleBySlug[slug]:null;
 if(!article)return <div className="container page"><h1 className="sr-only">Articolo non trovato</h1><Empty title="Articolo non trovato">Questo articolo non è nel Journal.</Empty></div>;
 const others=articles.filter(item=>item.slug!==slug).slice(0,2);
 return <article className="container page lv-article">
  <Breadcrumb items={[{label:'Journal',to:'/journal'},{label:article.title}]}/>
  <header className="lv-head"><p className="lv-label">{article.kicker} · {article.date}</p><h1>{article.title}</h1><p className="lv-article-author">{article.author}</p></header>
  <figure className={'lv-article-image'+(article.photo?'':' is-product')}><Photo src={article.image} alt={article.alt} width="1400" height="933" eager/></figure>
  <div className="lv-article-body"><p className="lv-article-lead">{article.summary}</p>{article.body.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div>
  <section className="lv-article-more" aria-labelledby="altri-articoli"><h2 id="altri-articoli">Altri articoli</h2><div className="lv-tiles lv-tiles-2">{others.map(item=><ArticleTile key={item.slug} article={item}/>)}</div></section>
 </article>;
}

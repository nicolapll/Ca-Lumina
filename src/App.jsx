import {Component,useEffect} from 'react';
import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom';
import {Store} from './store.jsx';
import {Layout} from './components/Layout.jsx';
import {Home,Collections} from './pages/Home.jsx';
import {Shop} from './pages/Shop.jsx';
import {Product} from './pages/Product.jsx';
import {Information} from './pages/Editorial.jsx';
import {ChiSiamo} from './pages/ChiSiamo.jsx';
import {Contact} from './pages/Contact.jsx';
import {Journal,Article} from './pages/Journal.jsx';
import {Cart,Checkout,Confirmation} from './pages/Commerce.jsx';
import {Empty} from './components/UI.jsx';
import {getSeo} from './data/seo.js';
class ErrorBoundary extends Component{state={error:false};static getDerivedStateFromError(){return {error:true}}render(){return this.state.error?<div className="container page"><h1>Qualcosa non ha funzionato.</h1><p>Il contenuto non è disponibile. Puoi ricaricare la pagina e riprovare.</p><button className="button" onClick={()=>window.location.reload()}>Ricarica la pagina</button></div>:this.props.children}}
function setMeta(selector,attribute,value){document.head.querySelector(selector)?.setAttribute(attribute,value)}
function Metadata(){const{pathname}=useLocation();useEffect(()=>{const seo=getSeo(pathname),canonical=new URL(seo.canonicalPath,__SITE_URL__).href,image=new URL(seo.image,__SITE_URL__).href,title=seo.title+' — Vetreria Ca’ Lumina';document.title=title;setMeta('meta[name="description"]','content',seo.description);setMeta('meta[name="robots"]','content',seo.index?'index,follow':'noindex,follow');setMeta('meta[property="og:title"]','content',title);setMeta('meta[property="og:description"]','content',seo.description);setMeta('meta[property="og:type"]','content',seo.type||'website');setMeta('meta[property="og:url"]','content',canonical);setMeta('meta[property="og:image"]','content',image);setMeta('meta[name="twitter:title"]','content',title);setMeta('meta[name="twitter:description"]','content',seo.description);setMeta('meta[name="twitter:image"]','content',image);setMeta('link[rel="canonical"]','href',canonical)},[pathname]);return null}
export default function App(){return <ErrorBoundary><BrowserRouter><Metadata/><Store><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="collezioni" element={<Collections/>}/><Route path="shop" element={<Shop/>}/><Route path="preferiti" element={<Shop saved/>}/><Route path="prodotto/:id" element={<Product/>}/><Route path="chi-siamo" element={<ChiSiamo/>}/><Route path="contatti" element={<Contact/>}/><Route path="journal" element={<Journal/>}/><Route path="journal/:slug" element={<Article/>}/><Route path="carrello" element={<Cart/>}/><Route path="checkout" element={<Checkout/>}/><Route path="conferma" element={<Confirmation/>}/><Route path="informazioni" element={<Information/>}/><Route path="*" element={<div className="container page"><h1 className="sr-only">Pagina non trovata</h1><Empty title="Questa pagina non è qui.">Puoi ripartire dalle nostre creazioni.</Empty></div>}/></Route></Routes></Store></BrowserRouter></ErrorBoundary>}

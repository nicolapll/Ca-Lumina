import {Component,useEffect} from 'react';
import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom';
import {Store} from './store.jsx';
import {Layout} from './components/Layout.jsx';
import {Home,Collections} from './pages/Home.jsx';
import {Shop} from './pages/Shop.jsx';
import {Product} from './pages/Product.jsx';
import {Information} from './pages/Editorial.jsx';
import {About} from './pages/ChiSiamo.jsx';
import {Contact} from './pages/Contact.jsx';
import {Cart,Checkout,Confirmation} from './pages/Commerce.jsx';
import {Empty} from './components/UI.jsx';
import {productById} from './data/catalog.js';
class ErrorBoundary extends Component{state={error:false};static getDerivedStateFromError(){return {error:true}}render(){return this.state.error?<div className="container page"><h1>Qualcosa non ha funzionato.</h1><p>Il contenuto non è disponibile. Puoi ricaricare la pagina e riprovare.</p><button className="button" onClick={()=>window.location.reload()}>Ricarica la pagina</button></div>:this.props.children}}
function Metadata(){const{pathname}=useLocation();useEffect(()=>{const titles={'/':'Vetri di Murano','/shop':'Shop','/collezioni':'Collezioni','/chi-siamo':'Chi siamo','/contatti':'Contatti','/carrello':'Carrello','/checkout':'Checkout test','/conferma':'Conferma ordine','/preferiti':'Preferiti','/informazioni':'Informazioni'};const id=pathname.startsWith('/prodotto/')?pathname.split('/')[2]:'';document.title=(titles[pathname]||(Object.hasOwn(productById,id)?productById[id].name:'Pagina non trovata'))+' — Vetreria Ca’ Lumina'},[pathname]);return null}
export default function App(){return <ErrorBoundary><BrowserRouter><Metadata/><Store><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="collezioni" element={<Collections/>}/><Route path="shop" element={<Shop/>}/><Route path="preferiti" element={<Shop saved/>}/><Route path="prodotto/:id" element={<Product/>}/><Route path="chi-siamo" element={<About/>}/><Route path="contatti" element={<Contact/>}/><Route path="carrello" element={<Cart/>}/><Route path="checkout" element={<Checkout/>}/><Route path="conferma" element={<Confirmation/>}/><Route path="informazioni" element={<Information/>}/><Route path="*" element={<div className="container page"><Empty title="Questa pagina non è qui.">Puoi ripartire dalle nostre creazioni.</Empty></div>}/></Route></Routes></Store></BrowserRouter></ErrorBoundary>}

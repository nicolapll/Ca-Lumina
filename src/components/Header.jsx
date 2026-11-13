import {useEffect,useRef,useState} from 'react';
import {Link,NavLink,useLocation,useNavigate} from 'react-router-dom';
import {Search,Heart,ShoppingBag,Menu,X,ArrowRight} from 'lucide-react';
import {Logo} from './UI.jsx';
import {useStore} from '../store.jsx';
const links=[['/','Home'],['/collezioni','Collezioni'],['/shop','Shop'],['/chi-siamo','Chi siamo'],['/contatti','Contatti']];
export function Header({immersive=false}){
 const{count}=useStore();const[menu,setMenu]=useState(false);const[search,setSearch]=useState(false);const[q,setQ]=useState('');const location=useLocation(),navigate=useNavigate();const menuButton=useRef(),searchInput=useRef(),searchButton=useRef();
 useEffect(()=>{setMenu(false);setSearch(false)},[location.pathname]);
 useEffect(()=>{if(search)searchInput.current?.focus()},[search]);
 // Match the existing mobile breakpoint; a closing panel must leave the tab order immediately.
 const[mobile,setMobile]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(max-width: 900px)').matches);
 useEffect(()=>{const media=window.matchMedia('(max-width: 900px)');const update=()=>setMobile(media.matches);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[]);
 const esc=e=>{if(e.key==='Escape'){if(menu){setMenu(false);menuButton.current?.focus()}if(search){setSearch(false);searchButton.current?.focus()}}};
 return <header onKeyDown={esc} className={'site-header'+(immersive?' immersive-header':'')}><div className="header-inner"><Logo/><nav className={'navigation'+(menu?' open':'')} id="navigation" inert={mobile&&!menu} aria-label="Navigazione principale">{links.map(([path,name])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setMenu(false)}>{name}</NavLink>)}</nav><div className="header-actions"><button ref={searchButton} className="icon-button" aria-label="Cerca prodotti" aria-expanded={search} onClick={()=>{setSearch(!search);setMenu(false)}}>{search?<X/>:<Search/>}</button><Link className="icon-button desktop-favorites" to="/preferiti" aria-label="Preferiti"><Heart/></Link><Link className="icon-button bag" to="/carrello" aria-label={'Carrello, '+count+' articoli'}><ShoppingBag/>{count>0&&<span className="cart-count">{count}</span>}</Link><button ref={menuButton} className="icon-button menu-toggle" aria-label={menu?'Chiudi menu':'Apri menu'} aria-expanded={menu} aria-controls="navigation" onClick={()=>{setMenu(!menu);setSearch(false)}}>{menu?<X/>:<Menu/>}</button></div></div>{search&&<form role="search" className="header-search" onSubmit={e=>{e.preventDefault();navigate('/shop?q='+encodeURIComponent(q));setSearch(false)}}><label htmlFor="global-search">Cerca una creazione</label><div><input ref={searchInput} id="global-search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Vasi, ambra, Laguna…"/><button type="submit" className="button">Cerca<ArrowRight size={18}/></button></div></form>}</header>;
}

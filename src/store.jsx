import {createContext,useContext,useState,useEffect,useCallback} from 'react';
import {productById} from './data/catalog.js';
import {track,gaItem} from './analytics.js';
const Context=createContext(null);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
function cleanCart(value){return Array.isArray(value)?value.filter(x=>x&&Object.hasOwn(productById,x.id)&&Number.isInteger(x.quantity)&&x.quantity>0&&x.quantity<=20).filter((x,i,a)=>a.findIndex(y=>y.id===x.id)===i):[]}
function cleanRecent(value){if(!Array.isArray(value))return[];const seen=new Set(),out=[];for(const id of value){if(typeof id==='string'&&Object.hasOwn(productById,id)&&!seen.has(id)){seen.add(id);out.push(id);if(out.length>=4)break}}return out}
const emptyCheckoutDraft={email:'',giftWrap:false,giftMessage:''};
function cleanCheckoutDraft(value){if(!value||typeof value!=='object'||Array.isArray(value))return emptyCheckoutDraft;const email=typeof value.email==='string'?value.email.slice(0,254):'';const giftWrap=value.giftWrap===true;const giftMessage=giftWrap&&typeof value.giftMessage==='string'?value.giftMessage.slice(0,200):'';return{email,giftWrap,giftMessage}}
export function Store({children}){
 const [cart,setCart]=useState(()=>cleanCart(read('calumina.cart.v1',[])));
 const [favorites,setFavorites]=useState(()=>{const v=read('calumina.favorites.v1',[]);return Array.isArray(v)?v.filter(x=>Object.hasOwn(productById,x)):[]});
 const [recentlyViewed,setRecentlyViewed]=useState(()=>cleanRecent(read('calumina.recent.v1',[])));
 const [checkoutDraft,setCheckoutDraft]=useState(()=>cleanCheckoutDraft(read('calumina.checkoutDraft.v1',emptyCheckoutDraft)));
 const [toast,setToast]=useState('');
 const [storageError,setStorageError]=useState(false);
 useEffect(()=>{try{localStorage.setItem('calumina.cart.v1',JSON.stringify(cart));localStorage.setItem('calumina.favorites.v1',JSON.stringify(favorites))}catch{setStorageError(true)}},[cart,favorites]);
 useEffect(()=>{try{localStorage.setItem('calumina.recent.v1',JSON.stringify(recentlyViewed))}catch{setStorageError(true)}},[recentlyViewed]);
 useEffect(()=>{try{if(checkoutDraft.email||checkoutDraft.giftWrap||checkoutDraft.giftMessage)localStorage.setItem('calumina.checkoutDraft.v1',JSON.stringify(checkoutDraft));else localStorage.removeItem('calumina.checkoutDraft.v1')}catch{setStorageError(true)}},[checkoutDraft]);
 useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(''),4500);return()=>clearTimeout(t)}},[toast]);
 // Carrello laterale: "added" è l'ultima creazione aggiunta, mostrata in evidenza nel pannello.
 const [drawer,setDrawer]=useState({open:false,added:null});
 const openDrawer=useCallback(()=>setDrawer(d=>({...d,open:true,added:null})),[]);
 const closeDrawer=useCallback(()=>setDrawer(d=>({...d,open:false})),[]);
 const add=(id,quantity=1)=>{setCart(old=>{const found=old.find(x=>x.id===id);return found?old.map(x=>x.id===id?{...x,quantity:Math.min(20,x.quantity+quantity)}:x):[...old,{id,quantity}]});setDrawer({open:true,added:{id,quantity}});const p=productById[id];if(p)track('add_to_cart',{currency:'EUR',value:p.price*quantity/100,items:[gaItem(p,quantity)]})};
 const change=(id,quantity)=>setCart(old=>quantity<=0?old.filter(x=>x.id!==id):old.map(x=>x.id===id?{...x,quantity:Math.min(20,quantity)}:x));
 const favorite=id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const saveFavorites=useCallback(ids=>{if(!Array.isArray(ids))return;setFavorites(old=>{const next=[...old];for(const id of ids){if(typeof id==='string'&&Object.hasOwn(productById,id)&&!next.includes(id))next.push(id)}return next.length===old.length?old:next})},[]);
 const trackViewed=useCallback(productId=>{if(typeof productId!=='string'||!Object.hasOwn(productById,productId))return;setRecentlyViewed(old=>old[0]===productId?old:[productId,...old.filter(id=>id!==productId)].slice(0,4))},[]);
 const complete=useCallback(order=>{try{try{localStorage.removeItem('calumina.checkoutDraft.v1')}catch{}setCheckoutDraft(emptyCheckoutDraft);const done=read('calumina.completed.v1',[]);if(Array.isArray(done)&&done.includes(order.id))return;localStorage.setItem('calumina.completed.v1',JSON.stringify([...(Array.isArray(done)?done:[]),order.id].slice(-50)));track('purchase',{transaction_id:order.id,currency:'EUR',value:((order.subtotal??order.total)-(order.discount??0))/100,shipping:(order.shipping??0)/100,items:order.items.map(x=>({...(productById[x.id]?gaItem(productById[x.id],x.quantity):{item_id:x.id,item_name:x.name,quantity:x.quantity}),price:x.amount/x.quantity/100}))});sessionStorage.removeItem('calumina.checkout');setCart(old=>old.map(item=>({...item,quantity:Math.max(0,item.quantity-(order.items.find(x=>x.id===item.id)?.quantity??0))})).filter(x=>x.quantity>0))}catch{setStorageError(true)}},[]);
 const count=cart.reduce((n,x)=>n+x.quantity,0),total=cart.reduce((n,x)=>n+productById[x.id].price*x.quantity,0);
 return <Context.Provider value={{cart,favorites,recentlyViewed,checkoutDraft,setCheckoutDraft,add,change,favorite,saveFavorites,trackViewed,total,count,toast,setToast,complete,storageError,drawer,openDrawer,closeDrawer}}>{children}</Context.Provider>
}
export const useStore=()=>useContext(Context);

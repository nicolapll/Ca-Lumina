import {useEffect,useId,useRef,useState} from 'react';
import {Check,ChevronDown} from 'lucide-react';

// Menu a tendina dello shop: sostituisce il <select> nativo, la cui lista aperta
// non si può personalizzare (su Mac appare il menu grigio di sistema).
// options: [[valore, etichetta], …]; il primo con valore vuoto azzera il filtro.
export function FilterSelect({label,value,options,onChange}){
 const[open,setOpen]=useState(false);
 const[right,setRight]=useState(false);
 const root=useRef(),button=useRef(),list=useRef();
 const id=useId();
 const current=options.find(([v])=>v===value);
 const active=Boolean(value)&&current&&current[0]!==options[0][0];

 function show(){
  const rect=button.current.getBoundingClientRect();
  setRight(rect.left+rect.width/2>window.innerWidth/2);
  setOpen(true);
 }
 function hide(focusButton){setOpen(false);if(focusButton)button.current?.focus()}
 function pick(v){onChange(v);hide(true)}

 useEffect(()=>{
  if(!open)return;
  const selected=list.current?.querySelector('[aria-selected=true]')||list.current?.querySelector('[role=option]');
  selected?.focus();
  const outside=event=>{if(!root.current?.contains(event.target))setOpen(false)};
  document.addEventListener('pointerdown',outside);
  return()=>document.removeEventListener('pointerdown',outside);
 },[open]);

 function onListKey(event){
  const items=[...list.current.querySelectorAll('[role=option]')];
  const index=items.indexOf(document.activeElement);
  const move=to=>{event.preventDefault();items[(to+items.length)%items.length]?.focus()};
  if(event.key==='ArrowDown')move(index+1);
  else if(event.key==='ArrowUp')move(index-1);
  else if(event.key==='Home')move(0);
  else if(event.key==='End')move(items.length-1);
  else if(event.key==='Escape'){event.preventDefault();hide(true)}
  else if(event.key==='Tab')setOpen(false);
  else if(event.key==='Enter'||event.key===' '){event.preventDefault();if(index>=0)pick(options[index][0])}
 }

 return <div className={'filter-select'+(open?' is-open':'')+(active?' is-active':'')} ref={root}>
  <button ref={button} type="button" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={active?`${label}: ${current[1]}`:label}
   onClick={()=>open?hide(false):show()}
   onKeyDown={event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();show()}}}>
   <span>{active?current[1]:label}</span><ChevronDown size={14} aria-hidden="true"/>
  </button>
  {open&&<ul ref={list} id={id} role="listbox" aria-label={label} className={'filter-select-list'+(right?' is-right':'')} onKeyDown={onListKey}>
   {options.map(([v,text])=><li key={v||'tutti'} role="option" tabIndex={-1} aria-selected={v===value} onClick={()=>pick(v)}>
    <span>{text}</span>{v===value&&<Check size={14} aria-hidden="true"/>}
   </li>)}
  </ul>}
 </div>;
}

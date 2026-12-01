import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {createApi} from '../server/api.mjs';
import {products,productGallery} from '../src/data/catalog.js';
import {getSeo,prerenderPaths,sitemapPaths} from '../src/data/seo.js';
import {normalizeItems} from '../server/validation.mjs';
import {answerQuestion,info} from '../src/data/info.js';
import {getAvailability} from '../src/data/commerce.js';
const env={STRIPE_SECRET_KEY:'sk_test_fixture',SESSION_SECRET:'academic-only-integration-secret-32chars',SITE_URL:'https://calumina.example',NODE_ENV:'test'};
const uuid='12345678-1234-4234-9234-123456789012';
const reply=data=>new Response(JSON.stringify(data),{status:200});
test('Percorso API con provider simulato: due Ondina, cookie, attesa, conferma e scadenza',async()=>{
 let session,posted;
 const api=createApi({env,fetchImpl:async(url,options)=>{
  if(options.method==='POST'){
   posted=new URLSearchParams(options.body);
   const cart=JSON.parse(posted.get('metadata[cart]'));
   session={id:'cs_test_journey12345',livemode:false,currency:'eur',status:'open',payment_status:'unpaid',amount_total:96000,metadata:{owner:posted.get('metadata[owner]'),project:posted.get('metadata[project]'),cart:JSON.stringify(cart)},line_items:{data:[{quantity:2,amount_total:96000,currency:'eur',description:'Vaso Ondina'}]}};
   return reply({livemode:false,url:'https://checkout.stripe.com/c/pay/'+session.id});
  }
  return reply(session);
 }});
 const start=await api(new Request(env.SITE_URL+'/api/checkout',{method:'POST',headers:{origin:env.SITE_URL,'Content-Type':'application/json'},body:JSON.stringify({items:[{id:'ondina',quantity:2,price:1}],email:'test@example.com',attemptId:uuid})}));
 assert.equal(start.status,200);
 assert.equal(posted.get('line_items[0][price_data][unit_amount]'),'48000');
 assert.equal(posted.get('line_items[0][quantity]'),'2');
 assert.equal(posted.get('cancel_url'),env.SITE_URL+'/checkout?annullato=1');
 assert.ok(posted.get('success_url').includes('{CHECKOUT_SESSION_ID}'));
 const cookie=start.headers.get('set-cookie').split(';')[0];
 const order=()=>api(new Request(env.SITE_URL+'/api/order?session_id='+session.id,{headers:{cookie}}));
 assert.equal((await(await order()).json()).status,'pending');
 session.status='complete';session.payment_status='paid';
 const paid=await(await order()).json();
 assert.equal(paid.status,'paid');assert.equal(paid.total,96000);assert.equal(paid.items[0].quantity,2);
 assert.deepEqual(await(await order()).json(),paid);
 const outsider=await api(new Request(env.SITE_URL+'/api/order?session_id='+session.id));
 assert.equal(outsider.status,403);
 session.status='expired';session.payment_status='unpaid';
 assert.equal((await(await order()).json()).status,'expired');
});
test('Tutti i dieci articoli hanno asset, identità univoca e prezzi autorevoli',()=>{
 assert.equal(products.length,32);assert.equal(new Set(products.map(p=>p.id)).size,32);
 for(const p of products){const gallery=productGallery(p),availability=getAvailability(p.id);assert.equal(gallery.length,p.single?1:3);for(const image of gallery)assert.ok(existsSync(new URL('../public'+image.src,import.meta.url)));assert.equal(normalizeItems([{id:p.id,quantity:2,price:0}])[0].price,p.price);assert.ok(p.description&&p.material&&p.dimensions&&p.gesture&&p.light);assert.ok(availability.label&&availability.detail);const path='/prodotto/'+p.id,seo=getSeo(path);assert.equal(seo.title,p.name);assert.ok(seo.description.length>80);assert.ok(sitemapPaths.includes(path));assert.ok(prerenderPaths.includes(path))}
 assert.ok(existsSync(new URL('../public/assets/certificato-autenticita-facsimile.svg',import.meta.url)));
 assert.equal(new Set(sitemapPaths).size,sitemapPaths.length);assert.equal(getSeo('/carrello').index,false);assert.equal(getSeo('/pagina-inesistente').index,false);
});
test('Assistente: nuovi prodotti e natura accademica hanno risposte coerenti',()=>{
 assert.equal(answerQuestion('Scultura Soffio').product,'soffio');
 assert.equal(answerQuestion('Coppa Marea').product,'marea');
 assert.equal(answerQuestion('Coppa Fiorita').product,'fiorita');
 assert.equal(answerQuestion('Sfera Giardino').product,'giardino');
 assert.match(answerQuestion('Collezione Millefiori').text,/tre forme/i);
 assert.match(answerQuestion('Quali prodotti avete?').text,/sculture/);
 assert.match(answerQuestion('Cos’è il progetto?').text,/immaginaria/);
 assert.match(info.hours,/non è visitabile/);
 assert.ok(!/da confermare|da validare|quando disponibili/.test(Object.values(info).join(' ')));
});
test('Su Vercel (produzione) senza Upstash il checkout funziona e il limite resta attivo in memoria',async()=>{
 const prod={...env,NODE_ENV:'production'};
 let calls=0;
 const api=createApi({env:prod,fetchImpl:async()=>{calls++;return reply({livemode:false,url:'https://checkout.stripe.com/c/pay/cs_test_prod'+calls})}});
 const checkout=n=>api(new Request(prod.SITE_URL+'/api/checkout',{method:'POST',headers:{origin:prod.SITE_URL,'Content-Type':'application/json','x-forwarded-for':'203.0.113.7'},body:JSON.stringify({items:[{id:'laguna',quantity:1}],email:'test@example.com',attemptId:uuid.slice(0,-2)+String(n).padStart(2,'0')})}));
 const first=await checkout(0);
 assert.equal(first.status,200);
 assert.match((await first.json()).url,/^https:\/\/checkout\.stripe\.com\//);
 for(let i=1;i<30;i++)assert.equal((await checkout(i)).status,200);
 assert.equal((await checkout(30)).status,429);
 assert.equal(calls,30);
});

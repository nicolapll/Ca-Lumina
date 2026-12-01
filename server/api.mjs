import {AppError,normalizeItems,validEmail,validUUID,validateCheckoutOptions,validateContact,validateNewsletter} from './validation.mjs';
import {digest,signSession,verifySession,readCookie} from './security.mjs';
import {askAssistant} from './assistant.mjs';
import {shippingCost,WELCOME_PROMOTION_CODE} from '../src/data/commerce.js';
const COOKIE='calumina_owner';
// Le richieste POST devono arrivare dal sito stesso. Oltre a SITE_URL accettiamo gli indirizzi
// che Vercel assegna al deploy (anteprime dei rami) e l'host a cui la richiesta è arrivata.
function allowedOrigins(request,env){
 const set=new Set();
 const add=value=>{try{if(value)set.add(new URL(value).origin)}catch{/* valore non valido: ignorato */}};
 add(env.SITE_URL);add(request.url);
 for(const host of [env.VERCEL_URL,env.VERCEL_BRANCH_URL,env.VERCEL_PROJECT_PRODUCTION_URL])if(host)add('https://'+host);
 const forwarded=request.headers.get('x-forwarded-host')||request.headers.get('host');
 if(forwarded){const proto=request.headers.get('x-forwarded-proto')||(/^(localhost|127\.0\.0\.1)(:|$)/.test(forwarded)?'http':'https');add(proto.split(',')[0].trim()+'://'+forwarded.split(',')[0].trim())}
 return set;
}

export function createApi({env=process.env,fetchImpl=globalThis.fetch}={}){
 const localLimits=new Map();
 function config(){if(!env.SESSION_SECRET||env.SESSION_SECRET.length<32)throw new AppError(503,'Il pagamento test non è ancora configurato. Il carrello è stato conservato.');if(!env.STRIPE_SECRET_KEY?.startsWith('sk_test_'))throw new AppError(503,'Il pagamento test non è ancora disponibile. Sono accettate soltanto credenziali Stripe di prova.');if(!env.SITE_URL)throw new AppError(503,'Il pagamento test non è ancora configurato.');const origin=new URL(env.SITE_URL).origin;if(env.NODE_ENV==='production'&&!origin.startsWith('https://'))throw new AppError(503,'Configurazione del pagamento non disponibile.');return origin}
 async function limit(request,kind,max){
 const ip=request.headers.get('x-vercel-forwarded-for')||request.headers.get('x-forwarded-for')?.split(',')[0]||'local';
 const key='calumina:rate:'+kind+':'+digest(ip+':'+(env.SESSION_SECRET||'local')).slice(0,24)+':'+Math.floor(Date.now()/3600000);
 if(env.UPSTASH_REDIS_REST_URL&&env.UPSTASH_REDIS_REST_TOKEN){let res;try{res=await fetchImpl(env.UPSTASH_REDIS_REST_URL+'/pipeline',{method:'POST',headers:{Authorization:'Bearer '+env.UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},body:JSON.stringify([['INCR',key],['EXPIRE',key,3600]]),signal:AbortSignal.timeout(8000)})}catch{throw new AppError(503,'Servizio temporaneamente non disponibile. Riprova più tardi.')}const data=await res.json();if(!res.ok||data[0]?.error||data[1]?.error||!Number.isInteger(data[0]?.result))throw new AppError(503,'Servizio temporaneamente non disponibile.');if(data[0].result>max)throw new AppError(429,'Hai effettuato troppe richieste. Riprova tra un’ora.');
 }else{
 // Senza Upstash il limite resta attivo in memoria, anche su Vercel: basta per un sito dimostrativo con pagamenti di prova.
 const count=(localLimits.get(key)||0)+1;localLimits.set(key,count);if(count>max)throw new AppError(429,'Hai effettuato troppe richieste. Riprova tra un’ora.');if(localLimits.size>1000)localLimits.clear()}
 }
 async function stripe(path,{method='GET',body,idempotency}={}){
 let result;try{result=await fetchImpl('https://api.stripe.com/v1/'+path,{method,headers:{Authorization:'Bearer '+env.STRIPE_SECRET_KEY,'Stripe-Version':'2026-10-28.endive',...(body?{'Content-Type':'application/x-www-form-urlencoded'}:{}),...(idempotency?{'Idempotency-Key':idempotency}:{})},body:body?.toString(),signal:AbortSignal.timeout(15000)})}catch{throw new AppError(502,'Stripe non è raggiungibile. Il carrello è conservato: puoi riprovare.')}
 const json=await result.json();if(!result.ok)throw new AppError(result.status===404?404:502,result.status===404?'Pagamento non trovato.':'Il servizio di pagamento ha rifiutato la richiesta. Riprova senza modificare il carrello.');if(json.livemode!==false)throw new AppError(403,'Le transazioni reali non sono consentite.');return json;
 }
 return async function api(request){
 let cookie;
 const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...(cookie?{'Set-Cookie':cookie}:{})}});
 try{
 const url=new URL(request.url),path=url.pathname;
 if(request.method==='POST'){
 const origin=request.headers.get('origin');if(!origin||!allowedOrigins(request,env).has(origin))throw new AppError(403,'Richiesta non autorizzata. Riapri il sito e riprova.');
 if(!request.headers.get('content-type')?.startsWith('application/json'))throw new AppError(415,'Formato della richiesta non valido.');
 }
 let body;
 if(request.method==='POST'){if(Number(request.headers.get('content-length'))>12000)throw new AppError(413,'Richiesta troppo grande.');const raw=await request.text();if(Buffer.byteLength(raw)>12000)throw new AppError(413,'Richiesta troppo grande.');try{body=JSON.parse(raw)}catch{throw new AppError(400,'Richiesta non valida.')}if(!body||Array.isArray(body)||typeof body!=='object')throw new AppError(400,'Richiesta non valida.')}
 if(path==='/api/checkout'&&request.method==='POST'){
 const items=normalizeItems(body.items),options=validateCheckoutOptions(body);if(!validEmail(body.email)||!validUUID(body.attemptId))throw new AppError(400,'Inserisci un’email valida e riprova.');const origin=config();await limit(request,'checkout',30);
 let token=readCookie(request,COOKIE),owner=verifySession(token,env.SESSION_SECRET);if(!owner){token=signSession(env.SESSION_SECRET);owner=verifySession(token,env.SESSION_SECRET);cookie=`${COOKIE}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800${origin.startsWith('https:')?'; Secure':''}`}
 const subtotal=items.reduce((sum,item)=>sum+item.price*item.quantity,0),delivery=shippingCost(subtotal);
 const params=new URLSearchParams({mode:'payment',locale:'it',customer_email:body.email.trim(),success_url:origin+'/conferma?session_id={CHECKOUT_SESSION_ID}',cancel_url:origin+'/checkout?annullato=1',allow_promotion_codes:'true','metadata[owner]':owner,'metadata[cart]':JSON.stringify(items.map(({id,quantity})=>({id,quantity}))),'metadata[project]':'calumina-test','metadata[gift_wrap]':options.giftWrap?'yes':'no','metadata[gift_message]':options.giftMessage,'shipping_address_collection[allowed_countries][0]':'IT','shipping_options[0][shipping_rate_data][type]':'fixed_amount','shipping_options[0][shipping_rate_data][fixed_amount][amount]':String(delivery),'shipping_options[0][shipping_rate_data][fixed_amount][currency]':'eur','shipping_options[0][shipping_rate_data][display_name]':delivery?'Spedizione assicurata':'Spedizione protetta gratuita','custom_text[submit][message]':'Pagamento in modalità di prova: usa la carta 4242 4242 4242 4242.'});
 items.forEach((p,i)=>{params.set(`line_items[${i}][price_data][currency]`,'eur');params.set(`line_items[${i}][price_data][unit_amount]`,String(p.price));params.set(`line_items[${i}][price_data][product_data][name]`,p.name);params.set(`line_items[${i}][price_data][product_data][metadata][catalog_id]`,p.id);params.set(`line_items[${i}][quantity]`,String(p.quantity))});
 const idempotency=digest(owner+'|'+body.attemptId+'|'+JSON.stringify(items)+'|'+body.email.trim()+'|'+JSON.stringify(options));const session=await stripe('checkout/sessions',{method:'POST',body:params,idempotency});
 if(!session.url||new URL(session.url).origin!=='https://checkout.stripe.com')throw new AppError(502,'Il pagamento non è disponibile. Il carrello è stato conservato.');return json({url:session.url});
 }
 if(path==='/api/order'&&request.method==='GET'){
 config();const owner=verifySession(readCookie(request,COOKIE),env.SESSION_SECRET);if(!owner)throw new AppError(403,'Non puoi accedere a questa conferma. Aprila dallo stesso browser usato per il pagamento.');const id=url.searchParams.get('session_id');if(!/^cs_test_[a-zA-Z0-9]{8,200}$/.test(id||''))throw new AppError(400,'Riferimento di pagamento non valido.');await limit(request,'order',120);
 const session=await stripe('checkout/sessions/'+encodeURIComponent(id)+'?expand[]=line_items&expand[]=discounts.promotion_code');if(session.metadata?.owner!==owner||session.metadata?.project!=='calumina-test')throw new AppError(403,'Questa conferma non è accessibile da questo browser.');
 if(session.status!=='complete'||session.payment_status!=='paid')return json({status:session.status==='expired'?'expired':'pending'});
 let items,subtotal,discount,delivery;try{const cart=JSON.parse(session.metadata.cart),normalized=normalizeItems(cart);if(normalized.length!==session.line_items?.data?.length)throw new Error();items=normalized.map((item,i)=>{const line=session.line_items.data[i],amount=line.amount_subtotal??line.amount_total;if(line.quantity!==item.quantity||amount!==item.price*item.quantity||line.currency!=='eur')throw new Error();return {id:item.id,quantity:item.quantity,name:item.name,amount}});subtotal=items.reduce((sum,item)=>sum+item.amount,0);discount=session.total_details?.amount_discount??0;delivery=session.total_details?.amount_shipping??shippingCost(subtotal);if(session.currency!=='eur'||session.amount_subtotal!=null&&session.amount_subtotal!==subtotal||!Number.isInteger(discount)||discount<0||discount>subtotal||delivery!==shippingCost(subtotal)||session.amount_total!==subtotal-discount+delivery)throw new Error()}catch{throw new AppError(502,'Impossibile verificare il riepilogo. Il carrello è stato conservato.')}
 return json({id:session.id,reference:'CL-'+session.id.slice(-10).toUpperCase(),status:'paid',subtotal,discount,shipping:delivery,total:session.amount_total,gift:{wrap:session.metadata.gift_wrap==='yes',message:session.metadata.gift_message||''},items});
 }
 if(path==='/api/contact'&&request.method==='POST'){
 const data=validateContact(body);if(body.website)throw new AppError(400,'Invio non accettato.');if(!validUUID(body.requestId))throw new AppError(400,'Ricarica la pagina prima di inviare.');if(!env.RESEND_API_KEY||!env.CONTACT_FROM||!env.CONTACT_TO)throw new AppError(503,'Il servizio di contatto non è ancora attivo. Il messaggio non è stato inviato.');await limit(request,'contact',5);
 const topicLabel={info:'Informazioni sulle creazioni',custom:'Pezzo su misura'}[data.topic]||'Non specificato',profileLabel={private:'Privato o collezionista',interior:'Interior designer o architetto',hospitality:'Hotel o hospitality'}[data.profile]||'Non specificato',meetingLabel={inperson:'Incontro in fornace',video:'Videochiamata'}[data.meeting]||'Non specificata';
 let res;try{res=await fetchImpl('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'calumina-'+digest(body.requestId+'|'+JSON.stringify(data))},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],reply_to:data.email,subject:'Richiesta dal sito Ca’ Lumina',text:`Nome: ${data.name}\nEmail: ${data.email}\nArgomento: ${topicLabel}\nProfilo: ${profileLabel}\nModalità preferita: ${meetingLabel}\n\n${data.message||'(Nessun messaggio aggiuntivo)'}`}),signal:AbortSignal.timeout(12000)})}catch{throw new AppError(502,'Il recapito non è stato confermato. Riprova: l’invio duplicato verrà evitato.')}const response=await res.json();if(!res.ok||!response.id)throw new AppError(502,'Il servizio non ha accettato il messaggio. Riprova più tardi.');return json({accepted:true});
 }
 if(path==='/api/newsletter'&&request.method==='POST'){
 const data=validateNewsletter(body);if(body.website)throw new AppError(400,'Invio non accettato.');if(!validUUID(body.requestId))throw new AppError(400,'Ricarica la pagina prima di inviare.');if(!env.RESEND_API_KEY||!env.CONTACT_FROM||!env.CONTACT_TO)throw new AppError(503,'La richiesta newsletter non è ancora configurata.');await limit(request,'newsletter',5);
 let res;try{res=await fetchImpl('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'calumina-newsletter-'+digest(body.requestId+'|'+data.email)},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],reply_to:data.email,subject:'Richiesta newsletter dimostrativa Ca’ Lumina',text:`Email: ${data.email}\nConsenso alla richiesta dimostrativa: sì\nCodice promozionale test comunicato: ${WELCOME_PROMOTION_CODE}\n\nQuesta richiesta non crea automaticamente una mailing list.`}),signal:AbortSignal.timeout(12000)})}catch{throw new AppError(502,'La richiesta non è stata confermata. Riprova più tardi.')}const response=await res.json();if(!res.ok||!response.id)throw new AppError(502,'Il servizio non ha accettato la richiesta. Riprova più tardi.');return json({accepted:true,promotionCode:WELCOME_PROMOTION_CODE});
 }
 if(path==='/api/assistant'&&request.method==='POST'){
 await limit(request,'assistant',40);return json(await askAssistant(body,{apiKey:env.GEMINI_API_KEY,fetchImpl}));
 }
 if(['/api/checkout','/api/contact','/api/newsletter','/api/order','/api/assistant'].includes(path))throw new AppError(405,'Metodo non consentito.');throw new AppError(404,'Servizio non trovato.');
 }catch(error){return json({error:error instanceof AppError?error.message:'Il servizio non è al momento disponibile. Riprova più tardi.',...(error.fields?{fields:error.fields}:{})},error.status||500)}
 }
}
export const api=createApi();

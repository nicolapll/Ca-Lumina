import {productById} from '../src/data/catalog.js';
export class AppError extends Error{constructor(status,message,fields){super(message);this.status=status;this.fields=fields}}
export function normalizeItems(items){
 if(!Array.isArray(items)||items.length<1||items.length>20)throw new AppError(400,'Il carrello deve contenere da 1 a 20 righe.');
 const grouped=new Map();
 for(const item of items){if(!item||typeof item.id!=='string'||!Object.hasOwn(productById,item.id))throw new AppError(400,'Un prodotto non è disponibile. Aggiorna il carrello.');if(!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>20)throw new AppError(400,'La quantità deve essere un intero tra 1 e 20.');const qty=(grouped.get(item.id)||0)+item.quantity;if(qty>20)throw new AppError(400,'Puoi acquistare al massimo 20 esemplari per creazione.');grouped.set(item.id,qty)}
 return [...grouped].sort(([a],[b])=>a.localeCompare(b)).map(([id,quantity])=>({id,quantity,price:productById[id].price,name:productById[id].name}));
}
export function validateContact(body){
 const name=typeof body.name==='string'?body.name.trim():'',email=typeof body.email==='string'?body.email.trim():'',message=typeof body.message==='string'?body.message.trim():'';
 const topic=typeof body.topic==='string'?body.topic:'',meeting=typeof body.meeting==='string'?body.meeting:'';
 const fields={};if(name.length<1||name.length>100)fields.name='Inserisci un nome tra 1 e 100 caratteri.';if(!validEmail(email))fields.email='Inserisci un indirizzo email valido.';if(message.length>4000)fields.message='Il messaggio non può superare 4.000 caratteri.';if(!['','info','custom'].includes(topic))fields.topic='Seleziona un argomento valido.';if(!['','inperson','video'].includes(meeting)||meeting&&topic!=='custom')fields.meeting='Seleziona una modalità valida.';
 if(Object.keys(fields).length)throw new AppError(400,'Controlla i campi indicati.',fields);
 return {name,email,topic,meeting:topic==='custom'?meeting:'',message};
}
export function validEmail(value){return typeof value==='string'&&value.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)}
export const validUUID=value=>typeof value==='string'&&/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(value);

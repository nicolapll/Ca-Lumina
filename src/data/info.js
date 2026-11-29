import {money,products} from './catalog.js';
import {commercePolicy} from './commerce.js';

export const info={
 origin:'Nel racconto del progetto, Ca’ Lumina nasce nel 1924 quando Mauro Tezzan, maestro vetraio, e sua moglie Laura aprono una piccola fornace a Murano. Oggi la guida la nipote Elena, con quattro maestri vetrai.',
 hours:'Ca’ Lumina è una maison immaginaria creata per un progetto accademico: non esistono un atelier visitabile o orari di apertura reali.',
 shipping:`${commercePolicy.shipping} ${commercePolicy.disclosure}`,
 returns:`${commercePolicy.returns} ${commercePolicy.disclosure}`,
 materials:'Il catalogo immaginario propone vasi, coppe e sculture in vetro artistico; la Lampada Rio comprende una base in metallo. Materiali, misure e prezzi sono dati progettuali della consegna.',
 contacts:'Puoi provare il modulo nella pagina Contatti usando dati di fantasia. Ca’ Lumina è un progetto accademico e non dispone di telefono, indirizzo o profili aziendali reali.',
};
export function answerQuestion(input){
 const q=input.toLocaleLowerCase('it');
 if(/progetto|immaginari|accademic|fittizi/.test(q))return {text:'Ca’ Lumina è la maison immaginaria della consegna JEVE. Identità e racconto derivano dal brief; immagini, prodotti e acquisti sono dimostrativi.',link:'/informazioni',label:'Scopri il progetto'};
 const budgetMatch=q.match(/(?:entro|sotto|massimo|max|budget(?:\s+di)?|fino\s+a)\s*(?:€\s*)?(\d{2,4})(?:[.,]\d{1,2})?/)||q.match(/(\d{2,4})(?:[.,]\d{1,2})?\s*(?:€|euro)/);
 if(budgetMatch){
  const budget=Number(budgetMatch[1])*100;
  const matches=products.filter(product=>product.price<=budget).sort((a,b)=>{
   const score=product=>Number(/blu|azzurr/.test(q)&&product.color==='Blu')*4+Number(/ambra|cald/.test(q)&&product.color==='Ambra')*4+Number(/vas/.test(q)&&product.category==='Vasi')*3+Number(/copp|centrotavol/.test(q)&&product.category==='Coppe e centrotavola')*3+Number(/lampad/.test(q)&&product.category.startsWith('Lampad'))*3+Number(/calic|bicchier|flute|caraff/.test(q)&&product.category==='Calici e bicchieri')*3+Number(/collan|orecchin|braccial|gioiell|perl/.test(q)&&product.category==='Perle e gioielli')*3+Number(/scultur/.test(q)&&product.category==='Sculture')*3+Number(/regal/.test(q)&&['fiorita','laguna','zaffiro'].includes(product.id))*2;
   return score(b)-score(a)||b.price-a.price;
  }).slice(0,3);
  if(!matches.length)return {text:`Nel catalogo dimostrativo non ci sono creazioni entro ${money(budget)}. Posso aiutarti a valutare un budget diverso.`,suggestions:['Mostrami il prodotto meno costoso','Esplora tutte le collezioni']};
  return {text:`Entro ${money(budget)} sceglierei ${matches.map(product=>product.name).join(', ')}. Sono tutte nel budget; apri le schede per confrontare forma, colore e dimensioni.`,products:matches.map(product=>product.id),suggestions:['Quale si adatta a un regalo?','Preferisco tonalità blu']};
 }
 if(/orari|apert|chius|visita/.test(q))return {text:info.hours,link:'/contatti',label:'Vai ai contatti'};
 if(/sped|conseg|trasport/.test(q))return {text:info.shipping};
 if(/reso|resi|rimbors|restitu/.test(q))return {text:info.returns};
 if(/mater|vetro|realizz|tecnic/.test(q))return {text:info.materials};
 if(/contatt|telefono|mail|indirizzo|parlar/.test(q))return {text:info.contacts,link:'/contatti',label:'Apri il modulo'};
 if(/ambra|ondina|giall/.test(q))return {text:'Nella selezione Classica trovi Vaso Ondina, con curve a spirale e tonalità ambra. È un prodotto del catalogo dimostrativo.',product:'ondina'};
 if(/soffio|scultur/.test(q))return {text:'Scultura Soffio è una goccia trasparente con un nastro blu, nella collezione Contemporanea.',product:'soffio'};
 if(/marea/.test(q))return {text:'Coppa Marea interpreta il vetro ambrato con un bordo ondulato, nella collezione Classica.',product:'marea'};
 if(/fiorita|coppa.*fior/.test(q))return {text:'Coppa Fiorita è una forma bassa e ondulata, rivestita di murrine blu, arancio, gialle e bianche nella collezione Millefiori.',product:'fiorita'};
 if(/giardino|sfera/.test(q))return {text:'Sfera Giardino è una scultura compatta in vetro pieno, attraversata da una costellazione di motivi floreali Millefiori.',product:'giardino'};
 if(/millefiori|murrin|floreal/.test(q))return {text:'La collezione Millefiori riunisce Vaso Millefiori, Coppa Fiorita e Sfera Giardino: tre forme diverse costruite attraverso colore e motivi floreali.',link:'/shop?collezione=Millefiori',label:'Esplora Millefiori'};
 if(/blu|azzurr|laguna/.test(q))return {text:'Coppa Laguna unisce trasparenze azzurre e linee blu. Puoi scoprirla nella collezione Contemporanea.',product:'laguna'};
 if(/classica|tradizion|colori caldi/.test(q))return {text:'La collezione Classica privilegia profili senza tempo e tonalità calde. Ti propongo Vaso Ondina, Coppa Marea e Vaso Canaletto.',products:['ondina','marea','canaletto'],link:'/shop?collezione=Classica',label:'Esplora la Classica'};
 if(/contemporanea|minimal|essenzial/.test(q))return {text:'La collezione Contemporanea lavora su linee essenziali, trasparenze e accenti blu. Coppa Laguna, Vaso Zaffiro e Scultura Soffio sono tre buoni punti di partenza.',products:['laguna','zaffiro','soffio'],link:'/shop?collezione=Contemporanea',label:'Esplora la Contemporanea'};
 if(/quale collezione|fa per me|consigli.*collezion/.test(q))return {text:'Se ami toni caldi e forme senza tempo scegli Classica; per linee pulite e riflessi blu, Contemporanea; per colore e motivi floreali, Millefiori. Dimmi quale atmosfera preferisci e restringo la scelta.',suggestions:['Preferisco toni caldi','Cerco forme minimaliste']};
 if(/regal|matrimoni|anniversar|occasion/.test(q))return {text:'Per un regalo sceglierei Coppa Laguna per la sua versatilità, Coppa Fiorita per un segno più vivace o Vaso Ondina per un gusto classico. Se mi indichi il budget posso restringere la proposta.',products:['laguna','fiorita','ondina'],suggestions:['Budget massimo 450 €','Preferisco un oggetto blu']};
 if(/prezz|prodott|vasi|vaso|copp|collezion|lampad|catalog/.test(q))return {text:'Puoi esplorare vasi, coppe, lampade e sculture. Usa i filtri dello shop per colore, collezione e prezzo.',link:'/shop',label:'Esplora lo shop'};
 if(/pag|carta|stripe|ordine/.test(q))return {text:'Gli acquisti sono esclusivamente di prova su Stripe. Nessun addebito reale e nessuna spedizione. La conferma appare solo dopo la verifica del pagamento test.'};
 return {text:'Posso aiutarti con prodotti, materiali, orari, spedizioni e resi. Per una richiesta diversa, trovi il nostro modulo nella pagina Contatti.',link:'/contatti',label:'Contattaci'};
}

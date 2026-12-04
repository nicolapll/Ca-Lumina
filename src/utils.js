export async function request(url,options={}){
 let response;try{response=await fetch(url,{...options,headers:{'Content-Type':'application/json',...options.headers},signal:options.signal||AbortSignal.timeout(20000)})}catch{throw new Error('Connessione non disponibile. Controlla la rete e riprova. I tuoi dati non sono stati cancellati.')}
 let data;try{data=await response.json()}catch{throw new Error('Il servizio non è al momento disponibile. Riprova tra poco.')}
 if(!response.ok){const error=new Error(data.error||'Si è verificato un errore. Riprova.');error.fields=data.fields;throw error}return data;
}

/** Restituisce l'articolo determinativo maschile plurale ("gli" o "i") davanti a una cifra. */
export function pluralArticle(count){
 return count===8||count===11||(count>=80&&count<90)||(count>=800&&count<900)?'gli':'i';
}

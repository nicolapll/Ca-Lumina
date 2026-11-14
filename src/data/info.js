export const info={
 origin:'Fondata negli anni ’20, Vetreria Ca’ Lumina è una maison di vetro artistico di Murano. La sua storia incontra oggi la ricerca e le collaborazioni con designer contemporanei.',
 hours:'Ca’ Lumina è una maison immaginaria creata per un progetto accademico: non esistono un atelier visitabile o orari di apertura reali.',
 shipping:'Nel percorso di acquisto dimostrativo la spedizione è gratuita. Gli ordini sono di prova: non vengono preparati o consegnati prodotti.',
 returns:'Il sito non effettua vendite reali. Non essendoci consegne o addebiti effettivi, non sono previsti resi o rimborsi reali.',
 materials:'Il catalogo immaginario propone vasi, coppe e sculture in vetro artistico; la Lampada Rio comprende una base in metallo. Materiali, misure e prezzi sono dati progettuali della consegna.',
 contacts:'Puoi provare il modulo nella pagina Contatti usando dati di fantasia. Ca’ Lumina è un progetto accademico e non dispone di telefono, indirizzo o profili aziendali reali.',
};
export function answerQuestion(input){
 const q=input.toLocaleLowerCase('it');
 if(/progetto|immaginari|accademic|fittizi/.test(q))return {text:'Ca’ Lumina è la maison immaginaria della consegna JEVE. Identità e racconto derivano dal brief; immagini, prodotti e acquisti sono dimostrativi.',link:'/informazioni',label:'Scopri il progetto'};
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
 if(/prezz|prodott|vasi|vaso|copp|collezion|lampad|catalog/.test(q))return {text:'Puoi esplorare vasi, coppe, lampade e sculture. Usa i filtri dello shop per colore, collezione e prezzo.',link:'/shop',label:'Esplora lo shop'};
 if(/pag|carta|stripe|ordine/.test(q))return {text:'Gli acquisti sono esclusivamente di prova su Stripe. Nessun addebito reale e nessuna spedizione. La conferma appare solo dopo la verifica del pagamento test.'};
 return {text:'Posso aiutarti con prodotti, materiali, orari, spedizioni e resi. Per una richiesta diversa, trovi il nostro modulo nella pagina Contatti.',link:'/contatti',label:'Contattaci'};
}

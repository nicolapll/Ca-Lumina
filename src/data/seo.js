import {products} from './catalog.js';
import {articles} from './journal.js';

export const defaultSeo={
 title:'Vetri di Murano',
 description:'Vetreria Ca’ Lumina: vetro artistico di Murano, collezioni immaginarie e design contemporaneo in un progetto accademico JEVE.',
 image:'/assets/hero-immersive.webp',
 index:true
};

export const seoPages={
 '/':defaultSeo,
 '/collezioni':{title:'Collezioni',description:'Scopri le collezioni Classica, Contemporanea e Millefiori di Ca’ Lumina, tre modi di raccontare luce, colore e vetro artistico.',image:'/assets/millefiori.webp',index:true},
 '/shop':{title:'Shop',description:'Vasi, lampade, lampadari, calici e gioielli in vetro di Murano soffiato a mano, divisi per reparto: catalogo dimostrativo del progetto Ca’ Lumina.',image:'/assets/ondina.webp',index:true},
 '/chi-siamo':{title:'Chi siamo',description:'La storia immaginaria di Ca’ Lumina: memoria muranese, progetto, materia e ricerca contemporanea raccontati attraverso il vetro.',image:'/assets/foto/vetro-canna.jpg',index:true},
 '/journal':{title:'Journal',description:'Il Journal della fornace Ca’ Lumina: come nasce una murrina, come scegliere un lampadario, come curare il vetro di Murano.',image:'/assets/foto/canne-colore.jpg',index:true},
 '/contatti':{title:'Contatti',description:'Contatta Ca’ Lumina per provare il modulo dimostrativo e scoprire come nasce il progetto accademico dedicato al vetro di Murano.',image:'/assets/hero.webp',index:true},
 '/informazioni':{title:'Informazioni',description:'Informazioni su acquisti test, immagini illustrative, spedizioni simulate, assistente AI e trattamento dei dati nel progetto Ca’ Lumina.',image:'/assets/hero.webp',index:true},
 '/preferiti':{title:'Preferiti',description:'Le creazioni Ca’ Lumina salvate nel browser.',image:'/assets/ondina.webp',index:false,canonicalPath:'/shop'},
 '/carrello':{title:'Carrello',description:'Riepilogo delle creazioni Ca’ Lumina aggiunte al carrello dimostrativo.',image:'/assets/ondina.webp',index:false},
 '/checkout':{title:'Checkout test',description:'Checkout dimostrativo Ca’ Lumina con pagamento esclusivamente in modalità test.',image:'/assets/ondina.webp',index:false},
 '/conferma':{title:'Conferma ordine',description:'Verifica dell’esito del pagamento di prova Ca’ Lumina.',image:'/assets/ondina.webp',index:false}
};

export function getSeo(pathname){
 const path=pathname==='/'?'/':pathname.replace(/\/+$/,'');
 if(seoPages[path])return {...seoPages[path],path,canonicalPath:seoPages[path].canonicalPath||path};
 if(path.startsWith('/journal/')){
  const article=articles.find(item=>item.slug===path.split('/')[2]);
  if(article)return {title:article.title,description:article.summary+' Dal Journal della fornace Ca’ Lumina.',image:article.image,index:true,path,canonicalPath:path,type:'article'};
 }
 if(path.startsWith('/prodotto/')){
  const product=products.find(item=>item.id===path.split('/')[2]);
  if(product)return {title:product.name,description:`${product.description} ${product.material}, ${product.dimensions}. Prezzo dimostrativo Ca’ Lumina.`,image:product.image,index:true,path,canonicalPath:path,type:'product'};
 }
 return {title:'Pagina non trovata',description:'La pagina richiesta non è disponibile. Esplora le collezioni e le creazioni Ca’ Lumina.',image:defaultSeo.image,index:false,path,canonicalPath:'/'};
}

export const sitemapPaths=[
 '/',
 '/collezioni',
 '/shop',
 '/chi-siamo',
 '/contatti',
 '/informazioni',
 '/journal',
 ...articles.map(article=>`/journal/${article.slug}`),
 ...products.map(product=>`/prodotto/${product.id}`)
];

// Vite genera un documento HTML dedicato anche per le pagine escluse dalla sitemap.
// In questo modo titolo, canonicale e direttiva robots sono corretti prima di React.
export const prerenderPaths=[
 ...Object.keys(seoPages),
 ...articles.map(article=>`/journal/${article.slug}`),
 ...products.map(product=>`/prodotto/${product.id}`)
];

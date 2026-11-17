import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import {getSeo,prerenderPaths,sitemapPaths} from './src/data/seo.js';

function normalizeSiteUrl(value){
 const raw=value||'http://localhost:3000';
 const url=new URL(/^https?:\/\//i.test(raw)?raw:`https://${raw}`);
 if(!['http:','https:'].includes(url.protocol))throw new Error('SITE_URL deve usare http o https.');
 return url.href.replace(/\/$/,'');
}

function escapeHtml(value){
 return String(value).replace(/[<>&'"]/g,char=>({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&#39;','"':'&quot;'}[char]));
}

function replaceMeta(html,attribute,key,value){
 const pattern=new RegExp(`<meta\\s+${attribute}=["']${key}["']\\s+content=["'][^"']*["']\\s*\\/?>`,'i');
 return html.replace(pattern,`<meta ${attribute}="${key}" content="${escapeHtml(value)}"/>`);
}

function renderSeoHtml(source,siteUrl,pathname){
 const seo=getSeo(pathname);
 const canonical=new URL(seo.canonicalPath,siteUrl+'/').href;
 const image=new URL(seo.image,siteUrl+'/').href;
 const title=`${seo.title} — Vetreria Ca’ Lumina`;
 let html=source
  .replace(/<title>[^<]*<\/title>/i,`<title>${escapeHtml(title)}</title>`)
  .replace(/<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,`<link rel="canonical" href="${escapeHtml(canonical)}"/>`);
 for(const [attribute,key,value] of [
  ['name','description',seo.description],
  ['name','robots',seo.index?'index,follow':'noindex,follow'],
  ['property','og:title',title],
  ['property','og:description',seo.description],
  ['property','og:type',seo.type||'website'],
  ['property','og:url',canonical],
  ['property','og:image',image],
  ['property','og:image:alt',seo.title+' — Vetreria Ca’ Lumina'],
  ['name','twitter:title',title],
  ['name','twitter:description',seo.description],
  ['name','twitter:image',image]
 ])html=replaceMeta(html,attribute,key,value);
 return html;
}

function htmlFile(pathname){
 return pathname==='/'?'index.html':pathname.replace(/^\//,'')+'.html';
}

function seoPlugin(siteUrl){return {
 name:'calumina-seo',
 enforce:'post',
 transformIndexHtml:html=>html.replaceAll('__SITE_URL__',siteUrl),
 generateBundle(_options,bundle){
  const index=bundle['index.html'];
  if(!index||typeof index.source!=='string')this.error('index.html non disponibile per la generazione SEO.');
  const source=index.source;
  index.source=renderSeoHtml(source,siteUrl,'/');
  for(const pathname of prerenderPaths){
   if(pathname==='/')continue;
   this.emitFile({type:'asset',fileName:htmlFile(pathname),source:renderSeoHtml(source,siteUrl,pathname)});
  }
  this.emitFile({type:'asset',fileName:'404.html',source:renderSeoHtml(source,siteUrl,'/pagina-inesistente')});
  const urls=sitemapPaths.map(path=>` <url><loc>${escapeHtml(siteUrl+path)}</loc></url>`).join('\n');
  this.emitFile({type:'asset',fileName:'robots.txt',source:`User-agent: *\nAllow: /\nDisallow: /carrello\nDisallow: /checkout\nDisallow: /conferma\nDisallow: /preferiti\n\nSitemap: ${siteUrl}/sitemap.xml\n`});
  this.emitFile({type:'asset',fileName:'sitemap.xml',source:`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`});
 }
}}

export default defineConfig(({mode})=>{
 const env=loadEnv(mode,process.cwd(),'');
 const siteUrl=normalizeSiteUrl(env.SITE_URL||env.VERCEL_PROJECT_PRODUCTION_URL||env.VERCEL_URL);
 return {plugins:[react(),seoPlugin(siteUrl)],define:{__SITE_URL__:JSON.stringify(siteUrl)},build:{sourcemap:false}};
});

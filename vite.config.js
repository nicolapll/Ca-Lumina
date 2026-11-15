import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import {sitemapPaths} from './src/data/seo.js';

function normalizeSiteUrl(value){
 const raw=value||'http://localhost:3000';
 const url=new URL(/^https?:\/\//i.test(raw)?raw:`https://${raw}`);
 if(!['http:','https:'].includes(url.protocol))throw new Error('SITE_URL deve usare http o https.');
 return url.href.replace(/\/$/,'');
}
function xml(value){return value.replace(/[<>&'\"]/g,char=>({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','\"':'&quot;'}[char]))}
function seoPlugin(siteUrl){return {
 name:'calumina-seo',
 transformIndexHtml:html=>html.replaceAll('__SITE_URL__',siteUrl),
 generateBundle(){
  const urls=sitemapPaths.map(path=>` <url><loc>${xml(siteUrl+path)}</loc></url>`).join('\n');
  this.emitFile({type:'asset',fileName:'robots.txt',source:`User-agent: *\nAllow: /\nDisallow: /carrello\nDisallow: /checkout\nDisallow: /conferma\nDisallow: /preferiti\n\nSitemap: ${siteUrl}/sitemap.xml\n`});
  this.emitFile({type:'asset',fileName:'sitemap.xml',source:`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`});
 }
}}
export default defineConfig(({mode})=>{const env=loadEnv(mode,process.cwd(),'');const siteUrl=normalizeSiteUrl(env.SITE_URL||env.VERCEL_PROJECT_PRODUCTION_URL||env.VERCEL_URL);return {plugins:[react(),seoPlugin(siteUrl)],define:{__SITE_URL__:JSON.stringify(siteUrl)},build:{sourcemap:false}}});

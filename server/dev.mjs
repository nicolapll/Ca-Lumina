import http from 'node:http';
import {existsSync,createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
import {loadEnvFile} from 'node:process';
for(const file of ['.env.local','.env'])if(existsSync(file))loadEnvFile(file);
const {api}=await import('./api.mjs');
const production=process.argv.includes('--production');
const args=process.argv;const port=Number(process.env.PORT||args[args.indexOf('--port')+1])||3000;
const vite=production?null:await(await import('vite')).createServer({server:{middlewareMode:true,allowedHosts:true},appType:'spa'});
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json'};
const server=http.createServer(async(req,res)=>{
 try{
 if(req.url.startsWith('/api/')){const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>12000){res.writeHead(413,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Richiesta troppo grande.'}));return}chunks.push(chunk)}const body=Buffer.concat(chunks);const request=new Request('http://'+(req.headers.host||'localhost:'+port)+req.url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body})});const response=await api(request);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(await response.text());return}
 if(vite){vite.middlewares(req,res);return}
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const root=resolve('dist');let file=path==='/'?resolve(root,'index.html'):resolve(root,'.'+path);if(!file.startsWith(root+sep)&&file!==root){res.writeHead(403);res.end();return}if(!existsSync(file)||!statSync(file).isFile()){if(extname(path)){res.writeHead(404);res.end('Not found');return}const clean=resolve(root,'.'+path+'.html');if(clean.startsWith(root+sep)&&existsSync(clean)&&statSync(clean).isFile())file=clean;else{file=resolve(root,'404.html');res.statusCode=404}}res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');createReadStream(file).pipe(res);
 }catch{res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Servizio non disponibile.'}))}
});
server.listen(port,'0.0.0.0',()=>console.log('Ca’ Lumina pronto sulla porta '+port));

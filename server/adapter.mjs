import {api} from './api.mjs';
export default async function handler(req,res){
 const origin=process.env.SITE_URL||'http://localhost:3000';
 const body=['GET','HEAD'].includes(req.method)?undefined:typeof req.body==='string'?req.body:JSON.stringify(req.body||{});
 const response=await api(new Request(new URL(req.url,origin),{method:req.method,headers:req.headers,body}));
 res.statusCode=response.status;for(const[k,v]of response.headers)res.setHeader(k,v);res.end(await response.text());
}

// Loopback-only QA. The offline path never contacts public providers.
// The opt-in /public/ path uses the unmodified Pages app and real public reads.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const types={js:'text/javascript',css:'text/css',bin:'application/octet-stream',html:'text/html',jpg:'image/jpeg',json:'application/json'};
createServer(async(req,res)=>{
 try{
  if(req.method!=='GET'||req.headers.host!=='127.0.0.1:8157')throw Error();
  const url=req.url.split('?')[0],live=url.startsWith('/public/');
  const test=url==='/tests/browser.html';
  const match=/^\/(?:public|docs)\/([\w-]+\.(?:js|html|css|bin|jpg|json))?$/.exec(url);
  if(!test&&!match)throw Error();
  const name=test?'tests/browser.html':'docs/'+(match[1]||'index.html');
  let body=await readFile(new URL('../'+name,import.meta.url));
  if(!live&&name==='docs/index.html')body=body.toString().replace('<html lang="en-CA">','<html lang="en-CA" data-local-drive="mock">');
  const hosts=live?' https://gis.toronto.ca https://services1.arcgis.com https://tiles.openfreemap.org':'';
  const scripts=test?" 'unsafe-inline'":'';
  res.writeHead(200,{'Content-Type':types[name.split('.').pop()],'Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; script-src 'self'"+scripts+"; connect-src 'self'"+hosts+"; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; frame-ancestors 'self'; form-action 'none'; object-src 'none'; base-uri 'none'"});
  res.end(body)
 }catch{res.writeHead(404);res.end()}
}).listen(8157,'127.0.0.1',()=>console.log('Review at http://127.0.0.1:8157/tests/browser.html'));

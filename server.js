import http from 'node:http';
import { createReadStream } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const assets = new Set(['/index.html', ...[2,3,4].map(i=>'/images/photo'+i+'.jpg')]);
function notFound(res) {
  res.writeHead(404, {'Content-Type':'text/plain'});
  res.end('Page not found.');
}
const server = http.createServer((req,res)=>{
  let path;
  try {
    path = new URL(req.url,'http://localhost').pathname;
  } catch {
    return notFound(res);
  }
  const asset = path === '/' ? '/index.html' : path;
  if(!['GET','HEAD'].includes(req.method) || !assets.has(asset)) return notFound(res);
  res.setHeader('Content-Type', asset.endsWith('.jpg') ? 'image/jpeg' : 'text/html; charset=utf-8');
  const file = createReadStream(resolve(root,'public',asset.slice(1)));
  file.on('error',()=>res.headersSent ? res.destroy() : notFound(res));
  file.pipe(res);
});
server.listen(Number(process.env.PORT || 3000),process.env.HOST || '0.0.0.0');

// Servidor local que imita a Cloudflare Pages: _headers, _redirects, URL sin .html, 404.html y compresión.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const root = path.resolve(process.argv[2] || path.join(import.meta.dirname, '..')), port = +(process.argv[3] || 4111);
const T = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.avif':'image/avif','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json' };
const rx = p => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'(.*)') + '$');
const rd = f => { try { return fs.readFileSync(path.join(root,f),'utf8') } catch { return '' } };
const headers = () => { const out=[]; let cur; for (const l of rd('_headers').split('\n')) { if (!l.trim()||l.trim().startsWith('#')) continue; if (!/^\s/.test(l)) out.push(cur={re:rx(l.trim()),h:[]}); else { const i=l.indexOf(':'); cur.h.push([l.slice(0,i).trim(), l.slice(i+1).trim()]) } } return out };
const redirects = () => rd('_redirects').split('\n').filter(l=>l.trim()&&!l.startsWith('#')).map(l=>{const [a,b,c]=l.trim().split(/\s+/); return {re:rx(a),to:b,code:+(c||302)}});
http.createServer((q,r)=>{ let u=decodeURIComponent(new URL(q.url,'http://x').pathname);
  const go=(c,to)=>{r.writeHead(c,{location:encodeURI(to)});r.end()};
  for (const x of redirects()) { const m=u.match(x.re); if (m) return go(x.code, x.to.replace(':splat', m[1]||'')) }
  if (/\/index\.html$/.test(u)) return go(308,u.replace(/index\.html$/,'')); if (/\.html$/.test(u) && fs.existsSync(path.join(root,u))) return go(308,u.replace(/\.html$/,''));
  let f=path.join(root,u), code=200; if (!f.startsWith(root)) f=root+'/404.html';
  if (fs.existsSync(f)&&fs.statSync(f).isDirectory()) { if(!u.endsWith('/')) return go(308,u+'/'); f=path.join(f,'index.html') } else if (!fs.existsSync(f)) f+='.html';
  if (!fs.existsSync(f)) { code=404; f=path.join(root,'404.html'); if(!fs.existsSync(f)){ code=200; f=path.join(root,'index.html') } }
  const H={'content-type':T[path.extname(f)]||'application/octet-stream'}; for (const x of headers()) if (x.re.test(u)) for (const [k,v] of x.h) H[k.toLowerCase()]=v;
  delete H['strict-transport-security']; if (H['content-security-policy']) H['content-security-policy']=H['content-security-policy'].replace(/;?\s*upgrade-insecure-requests/,'');
  let b=fs.readFileSync(f); if (/text|javascript|json|svg|xml/.test(H['content-type'])&&/br/.test(q.headers['accept-encoding']||'')) { b=zlib.brotliCompressSync(b,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}}); H['content-encoding']='br' }
  H['content-length']=b.length; r.writeHead(code,H); r.end(q.method==='HEAD'?undefined:b) }).listen(port,process.env.HOST||'127.0.0.1',()=>console.log(root,'->','http://'+(process.env.HOST||'127.0.0.1')+':'+port));

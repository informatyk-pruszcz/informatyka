import {createServer} from 'node:http';
import {readFile, stat, realpath} from 'node:fs/promises';
import {resolve, relative, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.gif':'image/gif','.ico':'image/x-icon','.woff2':'font/woff2','.zip':'application/zip','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.wasm':'application/wasm','.pdf':'application/pdf'};
const offlineCloud = 'export async function connectCloud(onData,onStatus,onTeacher){onStatus("Lokalny podgląd — bez połączenia z Firebase");onTeacher(false);return {isTeacher:()=>false};}';

export async function startServer(port = 0) {
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (pathname === '/') { response.writeHead(302,{Location:'/informatyka/'}); return response.end(); }
      if (!pathname.startsWith('/informatyka/')) { response.writeHead(404); return response.end('Use /informatyka/'); }
      let file = pathname.slice('/informatyka/'.length) || 'index.html';
      if (file.split(/[\\/]/).some(part => part.startsWith('.') || part === 'node_modules')) { response.writeHead(403); return response.end(); }
      // Nigdy nie serwuj konfiguracji/chmury produkcyjnej podczas lokalnego odbioru.
      if (file === 'config.js' || file === 'cloud.js') {
        response.writeHead(200,{'Content-Type':types['.js'],'Cache-Control':'no-store'});
        return response.end(file === 'cloud.js' ? offlineCloud : 'window.FIREBASE_CONFIG={projectId:"demo-local-offline"};');
      }
      let target = resolve(root, file);
      if ((await stat(target)).isDirectory()) target = resolve(target, 'index.html');
      target = await realpath(target);
      const rel = relative(root, target);
      if (rel.startsWith('..' + sep) || rel === '..' || resolve(target) === root) { response.writeHead(403); return response.end(); }
      response.writeHead(200,{'Content-Type':types[extname(target)] || 'application/octet-stream','Cache-Control':'no-store'});
      response.end(await readFile(target));
    } catch { response.writeHead(404); response.end('Not found'); }
  });
  await new Promise((resolve,reject) => {server.once('error',reject);server.listen(port,'127.0.0.1',resolve);});
  return {url:`http://127.0.0.1:${server.address().port}/informatyka/`, close:() => new Promise(resolve => {server.close(resolve);server.closeAllConnections();})};
}

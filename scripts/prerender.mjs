// Grava o HTML pronto de cada página em dist/, depois do build normal.
// Roda em `npm run build`, depois de `vite build` e de `vite build --ssr`.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(raiz, 'dist');
const ssr = path.join(raiz, 'dist-ssr');

const { render, PAGES, metaDaPagina, urlCanonica } = await import(path.join(ssr, 'entry-server.js'));
const modelo = await readFile(path.join(dist, 'index.html'), 'utf-8');

const escapar = (texto) =>
    texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const trocar = (html, regex, novo) => {
    const achou = typeof regex === 'string' ? html.includes(regex) : regex.test(html);
    if (!achou) throw new Error(`Marcador não encontrado no index.html: ${regex}`);
    return html.replace(regex, novo);
};

for (const rota of Object.keys(PAGES)) {
    const meta = metaDaPagina(rota);
    const url = urlCanonica(rota);
    const corpo = await render(rota);
    if (!corpo || corpo.length < 200) throw new Error(`HTML vazio para ${rota}`);

    let html = modelo;
    html = trocar(html, /<title>.*?<\/title>/s, `<title>${escapar(meta.title)}</title>`);
    html = trocar(html, /(<meta name="description" content=")[^"]*(")/, `$1${escapar(meta.description)}$2`);
    html = trocar(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${escapar(meta.title)}$2`);
    html = trocar(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${escapar(meta.description)}$2`);
    html = trocar(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
    html = trocar(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
    html = trocar(html, '<div id="root"></div>', `<div id="root">${corpo}</div>`);

    const arquivo = rota === '/' ? 'index.html' : `${rota.slice(1)}.html`;
    await mkdir(path.dirname(path.join(dist, arquivo)), { recursive: true });
    await writeFile(path.join(dist, arquivo), html);
    console.log(`pré-renderizado: ${rota} → dist/${arquivo} (${Math.round(html.length / 1024)} KB)`);
}

await rm(ssr, { recursive: true, force: true });

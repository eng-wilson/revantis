// Gera public/galeria.html (publicada em /galeria) com todos os renders de public/modelos (512 px),
// agrupados por equipamento, com a versão clay ao lado da versão detalhe, e src/data/modelos-lista.json
// com os renders que existem (o app escolhe o primeiro candidato disponível).
//   node modelagem/galeria.mjs
import fs from 'fs';
import path from 'path';

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..');
const pasta = path.join(raiz, 'public', 'modelos');
const arqs = fs.readdirSync(pasta).filter((f) => f.endsWith('-512.webp') && !f.startsWith('materiais'));

const grupos = new Map();
for (const f of arqs) {
  const base = f.replace(/-512\.webp$/, '');
  const detalhe = base.endsWith('-detalhe');
  const chave = detalhe ? base.slice(0, -'-detalhe'.length) : base;
  const g = grupos.get(chave) || {};
  g[detalhe ? 'detalhe' : 'clay'] = f;
  grupos.set(chave, g);
}
const kb = (f) => Math.round(fs.statSync(path.join(pasta, f)).size / 1024) + ' kB';
const equip = new Map();
for (const [chave, g] of [...grupos].sort()) {
  const nome = chave.split('-').slice(0, -1).join('-') || chave;
  const l = equip.get(nome) || [];
  l.push([chave, g]);
  equip.set(nome, l);
}
const card = (f, rotulo) => f
  ? `<figure><img src="/modelos/${f}" loading="lazy" alt="${f}"><figcaption>${rotulo} · ${kb(f)}</figcaption></figure>`
  : `<figure class="vazio"><div></div><figcaption>${rotulo} · —</figcaption></figure>`;
let corpo = '';
for (const [, l] of equip) {
  for (const [chave, g] of l) {
    corpo += `<section><h2>${chave}</h2><div class="par">${card(g.clay, 'clay · mapa e maquete')}${g.detalhe ? card(g.detalhe, 'detalhe · ficha do poço') : ''}</div></section>`;
  }
}
const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Revantis · biblioteca 3D</title>
<style>
body{margin:0;font-family:-apple-system,'Inter','Helvetica Neue',sans-serif;background:#F7F7F7;color:#202020;padding:28px 36px}
h1{font-size:22px;margin:0 0 4px}h1::after{content:"";display:block;width:28px;height:3px;background:#C9202D;margin-top:8px;border-radius:2px}
p{color:#686B6E;font-size:13px;margin:8px 0 22px}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:16px}
section{background:#fff;border:1px solid #EDEFF1;border-radius:14px;padding:14px 16px}
h2{font-size:13px;font-weight:600;margin:0 0 10px;font-family:ui-monospace,monospace}
.par{display:flex;gap:10px}figure{margin:0;flex:1;min-width:0}
img,.vazio div{width:100%;aspect-ratio:1;object-fit:contain;background:#F7F7F7;border-radius:10px;display:block}
figcaption{font-size:11.5px;color:#686B6E;margin-top:6px}
</style>
<h1>Biblioteca de maquinário 3D</h1>
<p>Industrial Precision · Minimalist Isometric Clay Render + Industrial Cutaway Diorama. Clay no mapa e na maquete; detalhe com textura só na ficha do poço, ao selecionar um componente. ${grupos.size} imagens-base, gerado em ${new Date().toLocaleString('pt-BR')}.</p>
<main>${corpo}</main></html>`;
fs.writeFileSync(path.join(raiz, 'public', 'galeria.html'), html);
// Renders disponíveis por resolução: o app usa o de 512 e só oferece o de 1024 se ele existir.
const porPx = (px) => fs.readdirSync(pasta).filter((f) => f.endsWith('-' + px + '.webp') && !f.startsWith('materiais')).map((f) => f.slice(0, -('-' + px + '.webp').length)).sort();
fs.writeFileSync(path.join(raiz, 'src', 'data', 'modelos-lista.json'), JSON.stringify({ 512: porPx(512), 1024: porPx(1024) }, null, 1) + '\n');
console.log('galeria:', grupos.size, 'renders');

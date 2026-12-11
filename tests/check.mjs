// Checagem estática do site, sem dependências: node tests/check.mjs
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const photos = JSON.parse(readFileSync(new URL("content/photos.json", root), "utf8"));
const problems = [];

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const duplicados = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (duplicados.length) problems.push(`ids duplicados: ${duplicados.join(", ")}`);

const anchors = [...new Set([...html.matchAll(/href="#([^"#]+)"/g)].map((m) => m[1]))];
const semDestino = anchors.filter((a) => !ids.includes(a));
if (semDestino.length) problems.push(`âncoras sem destino: ${semDestino.join(", ")}`);

const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
const semAlt = imgs.filter((t) => !/\salt="/.test(t));
if (semAlt.length) problems.push(`${semAlt.length} imagem(ns) sem alt`);

const waLinks = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map((m) => m[1]);
const waInvalidos = waLinks.filter(
  (u) => !u.startsWith("https://wa.me/5511999990000?text=") || u.length < 70
);
if (waInvalidos.length) problems.push(`${waInvalidos.length} link(s) de WhatsApp fora do padrão`);

const heroHigh = imgs.filter((t) => /fetchpriority="high"/.test(t));
if (heroHigh.length !== 1) problems.push("o hero deve ter exatamente 1 imagem com fetchpriority");

for (const section of ["inicio", "sobre", "servicos", "como-funciona", "depoimentos", "duvidas", "contato"]) {
  if (!html.includes(`id="${section}"`)) problems.push(`seção ausente: ${section}`);
}

const counts = {
  detalhes: (html.match(/<details\b/g) || []).length,
  cartoes: (html.match(/class="card[ "]/g) || []).length,
  depoimentos: (html.match(/class="t-card"/g) || []).length,
};
if (counts.detalhes !== 7) problems.push(`esperava 7 perguntas, achei ${counts.detalhes}`);
if (counts.cartoes !== 3) problems.push(`esperava 3 cartões, achei ${counts.cartoes}`);
if (counts.depoimentos !== 3) problems.push(`esperava 3 depoimentos, achei ${counts.depoimentos}`);

if (!html.includes("fonts.gstatic.com") || !html.includes("preconnect")) {
  problems.push("preconnect das fontes ausente");
}

const fotosNoHtml = photos.photos.filter((p) => html.includes(p.id)).length;
if (fotosNoHtml !== photos.photos.length) {
  problems.push(`photos.json e index.html divergem (${fotosNoHtml}/${photos.photos.length})`);
}

if (problems.length) {
  console.error("Falhou:\n- " + problems.join("\n- "));
  process.exit(1);
}

console.log(`ok: ${imgs.length} imagens, ${waLinks.length} links de WhatsApp, ${counts.detalhes} perguntas`);

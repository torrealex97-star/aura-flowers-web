// Comprueba que lo escrito a mano para SEO sigue igual que el catálogo y la página visible.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const leer = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const window = {};
new Function("window", leer("js/productos.js"))(window);
const productos = window.AURA_CATALOGO.productos;
const bloques = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

test("las preguntas de FAQPage están visibles en la portada, palabra por palabra", () => {
  const html = leer("index.html");
  const faq = bloques(html).find((b) => b["@type"] === "FAQPage").mainEntity;
  assert.strictEqual(faq.length, 8);
  for (const q of faq) assert.ok(html.includes(`<summary>${q.name}<i></i></summary><div class="acc-body">${q.acceptedAnswer.text}</div>`), q.name);
});

test("llms.txt, sitemap y páginas de categoría incluyen todas sus piezas", () => {
  const llms = leer("llms.txt"), mapa = leer("sitemap.xml");
  for (const p of productos) {
    assert.ok(llms.includes(`?id=${p.id})`), "llms.txt: " + p.id);
    assert.ok(mapa.includes(`?id=${p.id}<`), "sitemap: " + p.id);
  }
  for (const cat of ["collares", "pendientes"]) {
    const html = leer(cat + ".html");
    const lista = bloques(html)[0]["@graph"][0].mainEntity.itemListElement.map((i) => i.url.split("=")[1]);
    assert.deepStrictEqual(lista, productos.filter((p) => p.categoria === cat).map((p) => p.id));
    for (const id of lista) assert.ok(html.includes(`href="producto.html?id=${id}"`), id);
  }
});

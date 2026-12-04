# Plan SEO + GEO de Aura Flowers

No se publica en la web (`.vercelignore`). Solo se han usado datos que ya estaban en el repositorio.

## 1. Arquitectura de entidades y búsquedas

Entidad principal: **Aura Flowers** (marca de joyería botánica, Lloret de Mar, fundadora Amanda).

| Intención | Página | Estado |
|---|---|---|
| Marca y genérica ("joyas con flores naturales") | `/` | Hecha |
| "collar / colgante con flores naturales" | `/collares.html` | Hecha |
| "pendientes con flores naturales" | `/pendientes.html` | Hecha |
| "anillo con flores" | `/anillos.html` | Pendiente: solo 2 piezas |
| "joya con orquídea natural" (por flor) | `/orquideas.html` | Pendiente: la primera candidata (4 collares y colgantes) |
| "joya con mi ramo de novia" (regalo / a medida) | `/a-medida.html` | Pendiente: la de más intención de compra; hoy es `/#a-medida` |
| "regalo para amante de la naturaleza" | FAQ de la portada | Hecha |
| Por material (acero, baño de oro) | Sin página | Faltan datos de material en varias piezas |

Crea una página nueva solo cuando tenga texto propio y piezas reales. Una intención, una URL.

**Slugs:** se mantienen. Ya son descriptivos (`colgante-orquidea-fucsia`) y de ellos dependen la hoja de stock, el backend y los enlaces de anuncios. Única rareza: `anillos-perla-granate` se llama «Anillos Pétalo»; cambiarlo exige tocar también la hoja de stock.

## 2. Textos para ser citados

- Portada: bloque «¿Qué es Aura Flowers?» (definición, especificaciones, «Ideal si buscas…»).
- Categorías: `collares.html`, `pendientes.html`.
- Plantilla de ficha: `js/producto.js` (descripción, «Ideal si…», materiales, agua y sol, medidas).

## 3. Datos estructurados

- `index.html`: `JewelryStore` (con `Brand`) y `FAQPage`.
- Categorías: `CollectionPage`, `ItemList`, `BreadcrumbList`.
- Fichas: `Product`, generado por `js/producto.js`.

Límites:
- `Product` no lleva `offers` porque no hay precios publicados. Google avisará de que falta `offers`, `review` o `aggregateRating` y no mostrará resultado enriquecido de producto.
- Google ya casi no muestra el resultado enriquecido de FAQ. El marcado sirve para que se entienda el contenido.
- Muchos rastreadores de IA no ejecutan JavaScript: **no ven las fichas** (`producto.html?id=…`). Sí ven la portada, las categorías y `llms.txt`. Siguiente mejora técnica: generar una página HTML estática por pieza.

## 4. Preguntas conversacionales

Las 8 están en `index.html` → «Preguntas frecuentes», iguales en `FAQPage`. `tests/seo.test.js` falla si dejan de coincidir.

## 5. llms.txt

En `/llms.txt`. Es una propuesta de estándar: ningún gran buscador de IA ha confirmado que la use. Al añadir una pieza, actualiza `llms.txt`, `sitemap.xml` y la lista estática de su categoría; luego ejecuta `node --test tests/*.test.js`.

## 6. Confianza (E-E-A-T): lo que falta y solo puede aportar la marca

Por orden de impacto:

1. **Datos legales** en `js/config.js` → `legal`: titular, NIF, domicilio, email. Hoy salen como «pendiente de completar».
2. **Precios** (o un «desde») y **coste y plazo de envío** con cifras.
3. **Email de contacto**, idealmente `@auraflowers21.com`. La portada dice «WhatsApp o email» y no hay email.
4. **Piezas disponibles**: hoy las 16 figuran como vendidas.
5. **Medidas** de cada pieza (largo de cadena, tamaño del colgante).
6. **Materiales exactos** de cada metal. No escribir «plata 925» o «hipoalergénico» sin certificado del proveedor.
7. **Origen de las flores** y cuánto dura el secado.
8. **Reseñas reales** de clientas, con nombre y permiso. Nunca inventadas. Marcarlas con `Review` solo si están visibles en la web.
9. **Página «Sobre Amanda»** con foto actual y proceso.
10. **Fuera de la web:** Perfil de Empresa de Google, Google Search Console y Bing Webmaster (enviar el sitemap), y menciones en directorios de artesanía, prensa local o blogs de bodas. Las IA recomiendan sobre todo lo que otros dicen de la marca.

Revisa también las frases de marca «eterna» y «para siempre»: son poéticas, no una garantía de conservación.

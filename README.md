# Aura Flowers

Tienda online de **Aura Flowers**: joyería artesanal con flores naturales, hecha a mano por Amanda en Lloret de Mar.
Web estática (HTML, CSS y JavaScript, sin dependencias) publicada con GitHub Pages desde la rama `main`.

**Web:** https://auraflowers21.com/

📣 **Kit de anuncios (diseños, textos, enlaces y segmentación):** https://auraflowers21.com/anuncios/ — archivos en `anuncios/`

🧭 **Ideas, decisiones y herramientas para las próximas webs:** [GUIA-PROXIMAS-WEBS.md](GUIA-PROXIMAS-WEBS.md) · carpeta `herramientas/`

➡️ **Qué falta configurar (pagos, pedidos, píxeles, datos legales): [CONFIGURACION.md](CONFIGURACION.md)**

## Páginas

| Página | Para qué |
|---|---|
| `index.html` | Portada, colección, historia, taller, a medida, Instagram, preguntas y contacto |
| `producto.html?id=ID` | Ficha de cada pieza (enlace ideal para anuncios) |
| `checkout.html` | Carrito → datos → envío → pago → confirmación |
| `legal.html` | Aviso legal, condiciones de venta, privacidad y cookies |

## Dónde se edita cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Piezas: fotos, nombre, descripción, categoría, stock, estado (disponible / agotado / próximamente) | `js/productos.js` |
| WhatsApp, redes sociales, datos de Bizum/IBAN, conexión de pedidos, píxeles, datos legales | `js/config.js` |
| Textos de la portada y la historia | `index.html` |
| Colores, tipografías y diseño | `css/aura.css` (variables al principio) |
| Backend de pedidos (Google Sheets) | `backend/google-apps-script/Code.gs` |

## Añadir una pieza nueva (2 minutos)

1. Sube sus fotos a `assets/productos/` (verticales 4:5, mínimo 1000 px de ancho).
2. En `js/productos.js`, copia un bloque `{ ... }`, pégalo arriba del todo y cambia sus datos.
3. `estado: "disponible"`, `stock: 1` (pieza única). Guarda y sube el cambio.
4. Si usas Google Sheets, añade también una fila en la hoja **Stock** con el mismo `id`.

## Marcar una pieza como vendida

- **Con Google Sheets conectado:** se marca sola como `agotado` al recibir el pedido. También puedes cambiar la columna *Estado* de la hoja **Stock**.
- **Sin Google Sheets:** en `js/productos.js`, cambia `estado: "agotado"` (o `stock: 0`).

La pieza sigue visible en la web con la etiqueta **VENDIDA** y el botón «Encargar una similar», como parte del portfolio de Aura Flowers. Para volver a ponerla a la venta: `estado: "disponible"` y `stock: 1`.

## Vídeo de portada

- `assets/video/aura-hero-1080.mp4` (ordenador) y `aura-hero-720.mp4` (móvil): lo primero que se ve al entrar. Se reproduce solo y en silencio (los navegadores no permiten sonido automático).
- `assets/video/aura-musica.m4a`: música que suena al pulsar «Activar sonido». Pista «Chillout Lounge» de Good_B_Music (Pixabay, licencia de contenido de Pixabay: uso comercial gratuito, sin atribución obligatoria).
- Para cambiar el vídeo, sustituye esos archivos por MP4 verticales H.264 con el mismo nombre, y `aura-hero-portada.jpg` por un fotograma suyo.

## Fotos

- `assets/brand/`: logotipo real (dorado y marfil con fondo transparente), favicon e imagen para compartir.
- `assets/hero/`, `assets/taller/`: fotos de la portada, del taller y de ambiente.
- `assets/historia/`: fotos de infancia (solo se usan en la historia).
- `assets/aura/`, `assets/ig/`: fotos de las piezas. Las de `assets/ig/` son de baja resolución (360×640); conviene sustituirlas por fotos originales.

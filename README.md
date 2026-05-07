# La Galiet — Landing de pedidos

Landing estática mobile-first para redirigir tráfico de Meta Ads a Rappi o DiDi.
HTML + CSS + JS puro. Sin backend, sin carrito, sin frameworks.

---

## 1. Qué es este proyecto

Router de decisión para campañas de Meta Ads de La Galiet.
El usuario entra desde pauta, ve la propuesta visual y elige Rappi o DiDi.
La página dispara eventos de Meta Pixel (y GA4 cuando esté configurado) antes de redirigir.

**Concepto visual:** "Antojo relleno, pedido fácil."

---

## 2. Links oficiales de pedido

| Partner | URL |
|---------|-----|
| Rappi   | `https://rappi.onelink.me/C1mS/rwsvzpkr` |
| DiDi    | `https://d.didiglobal.com/owMgN0N` |

Para cambiar los links: editar `index.html` (4 ocurrencias por partner: header, hero, mobile-bar, CTA final — actualizar `href` y `data-url` de cada botón) y `script.js` (objeto `PARTNERS`, líneas 11-36, propiedad `url`).

---

## 3. Medición — Meta Pixel

**Pixel ID instalado:** `26565103016451603`

Ubicación: `index.html`, dentro del `<head>` (snippet oficial de Meta + `<noscript>` de respaldo).

**PageView** se dispara una sola vez al cargar la página.

**Eventos custom** disparados desde `script.js` al hacer clic en los botones:

| Acción del usuario | Eventos Meta Pixel |
|--------------------|--------------------|
| Click en Rappi | `trackCustom: Click_Rappi` · `track: Lead {partner: rappi}` · `trackCustom: Outbound_Click {partner: rappi}` |
| Click en DiDi  | `trackCustom: Click_DiDi`  · `track: Lead {partner: didi}`  · `trackCustom: Outbound_Click {partner: didi}` |

Si fbevents.js no carga (adblock, fallo de red), los botones siguen funcionando sin medir gracias a `if (typeof fbq === 'function')`.

---

## 4. Medición — GA4 (omitido en esta versión)

**GA4 NO está integrado.** Decisión de proyecto: priorizar publicación rápida y medir solo desde Meta, ya que la pauta inicial es 100% Meta Ads.

Si más adelante se necesita GA4, los pasos son:

1. En `index.html` (head), agregar el snippet oficial de GA con el Measurement ID real (`G-XXXXXXXXXX`):
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```
2. En `script.js`, reactivar eventos `click_rappi`, `click_didi`, `outbound_click` con guarda `if (typeof gtag === 'function')`.

Hoy la landing **no tiene código activo de GA4** — ni script en HTML ni función gtag en JS.

---

## 5. Cómo abrirlo localmente

```bash
cd /Users/mac/la-galiet-landing
python3 -m http.server 8765
# Abrir http://localhost:8765
```

(`open index.html` también funciona pero las fuentes y algunos `fetch` requieren servidor.)

---

## 6. Cómo cambiar textos

Archivo: `index.html`. Copy aprobado actual:

| Sección | Texto |
|---------|-------|
| H1 hero | `Galletas rellenas a domicilio en Bogotá.` |
| Subtítulo hero | `Pide ahora por Rappi o DiDi y recibe desde tu tienda más cercana.` |
| Microcopy hero | `Doraditas por fuera, cremosas por dentro y listas para resolver tu antojo.` |
| Tag header | `Galletas rellenas · Domicilios en Bogotá` |
| Promesa 1 título | `Galletas rellenas` |
| Promesa 1 texto | `Rellenos cremosos y masas doraditas para ese antojo que no da espera.` |
| Promesa 2 título | `Domicilios en Bogotá` |
| Promesa 2 texto | `Pide por Rappi o DiDi y recibe desde la tienda más cercana.` |
| Promesa 3 título | `Pedido fácil` |
| Promesa 3 texto | `Elige tu app favorita y termina tu pedido en segundos.` |
| Galería H2 | `Por dentro pasa lo bueno.` |
| Bloque marca | `La Galiet, pionera en galletas rellenas en Colombia desde 2017.` |
| CTA final H2 | `Pide La Galiet hoy.` |
| CTA final texto | `Elige Rappi o DiDi y recibe tus galletas desde la tienda más cercana.` |
| Botón Rappi | eyebrow `Pedir por` + `Rappi` + microcopy `Llega calientita` |
| Botón DiDi | eyebrow `Pedir por` + `DiDi` + microcopy `Entrega express` |

---

## 7. Assets reales integrados (estado actual)

| Slot | Archivo final en `assets/` | Origen |
|------|----------------------------|--------|
| Logo (header + footer) | `logo-la-galiet.png` (600×600 PNG con transparencia, 128 KB) | `galiet_logo.png` |
| Hero | `hero-galleta.jpg` (787×1400, 159 KB) | `La Galiet Abril (68).jpg` — bandeja de galletas con frosting cremoso. Elegida porque es vertical, doradita por fuera, textura cremosa al máximo y refuerza directo el H1 *"Galletas doraditas por fuera, cremosas por dentro."* |
| Galería 1 | `galeria-1.jpg` (1222×1400, 412 KB) | `La Galiet Abril (80).jpg` — caja abierta con 4 sabores y logo en la tapa |
| Galería 2 | `galeria-2.jpg` (787×1400, 226 KB) | `La Galiet Abril (69).jpg` — stack lifestyle de 3 galletas en mano |
| Galería 3 | `galeria-3.jpg` (787×1400, 254 KB) | `La Galiet Abril (63).jpg` — vista de variedad sobre madera |

Originales preservados en `assets/incoming/` por si hay que rehacer un crop.
Optimización aplicada: `sips --resampleHeightWidthMax 1400 -s formatOptions 82` (built-in macOS, sin instalar nada).

**Pendiente de optimización:** conversión a WebP (queda postergada — `sips` no exporta WebP nativamente y se decidió no instalar `cwebp`/Squoosh CLI). JPG actuales pesan 159–412 KB, dentro de presupuesto razonable para mobile.

---

## 8. Cómo reemplazar fotos

Todas en `/assets/`.

| Slot | Archivo final | Tamaño/peso recomendado |
|------|---------------|--------------------------|
| Hero | `hero-galleta.jpg` | 800×800 cuadrada o vertical · ≤180 KB |
| Galería 1 | `galeria-1.jpg` | 600×600 o 4:5 · ≤200 KB |
| Galería 2 | `galeria-2.jpg` | 600×600 o 4:5 · ≤200 KB |
| Galería 3 | `galeria-3.jpg` | 600×600 o 4:5 · ≤200 KB |

**Foto hero recomendada:** galleta abierta o partida, relleno cremoso visible, doradita por fuera, fondo limpio. La forma del hero es orgánica suave (no circular) → la foto se recorta con `object-fit: cover` dentro de un blob.

Pasos para cambiarlas:
1. Copiar el archivo nuevo a `/assets/` con el mismo nombre.
2. Si el nombre cambia, actualizar `src` y `alt` en `index.html`.
3. Optimizar con https://squoosh.app o `sips --resampleHeightWidthMax 1400 -s formatOptions 82 in.jpg --out out.jpg`.

---

## 9. Cómo reemplazar imagen OG (preview de redes)

Archivo: `assets/preview-og-placeholder.svg`

**IMPORTANTE:** Meta y WhatsApp **no leen SVG** en `og:image`. Antes de pautar:

1. Crear imagen 1200×630 px en JPG o PNG (recomendado JPG ≤200 KB).
2. Subirla a `/assets/` con un nombre como `preview-og.jpg`.
3. Actualizar 2 metas en `index.html`: `og:image` y `twitter:image`.
4. Confirmar que la URL absoluta funcione (https://la-galiet-pedidos.pages.dev/assets/preview-og.jpg).
5. Validar en https://developers.facebook.com/tools/debug/

---

## 10. Cómo publicar en Cloudflare Pages

### URL provisional (sin dominio personalizado)

Por ahora la landing se publica directamente en la URL gratuita de Cloudflare Pages:

```
https://la-galiet-pedidos.pages.dev
```

Esta URL es la que Cloudflare asigna al proyecto cuando lo creas con ese nombre. Si Cloudflare entrega una URL distinta (por colisión de nombres), actualizar 3 lugares en `index.html`:
- `<link rel="canonical">` (línea ~13)
- `<meta property="og:url">` (línea ~20)
- `<meta name="twitter:image">` y `<meta property="og:image">` si están con la URL absoluta

### Pasos de publicación

```bash
cd /Users/mac/la-galiet-landing
git init
git add .
git commit -m "feat: landing La Galiet v1"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/la-galiet-landing.git
git push -u origin main
```

1. https://dash.cloudflare.com → **Pages** → **Create a project** → **Connect to Git**.
2. Autorizar GitHub y elegir el repositorio.
3. **Project name:** `la-galiet-pedidos` (esto define la URL `la-galiet-pedidos.pages.dev`).
4. **Build settings**: Framework preset *None*, Build command *vacío*, Build output directory `/`.
5. **Save and Deploy**.

Tiempo estimado de despliegue: menos de 60 segundos.

### Auto-redeploy desde GitHub

Una vez conectado el repo, **cada `git push` a la rama `main` dispara un redeploy automático** en Cloudflare Pages. Tiempo de propagación: 30-90 segundos. No hay que tocar el dashboard de Cloudflare para cambios futuros — todo se hace por commits.

```bash
# Flujo típico para cambios futuros
cd /Users/mac/la-galiet-landing
# editar archivos…
git add .
git commit -m "tweak: ajuste de copy"
git push
# Cloudflare detecta el push y hace redeploy automático.
```

### Dominio personalizado — pendiente para fase futura

`pedidos.lagaliet.com` queda pendiente de conectar en una fase posterior. Cuando se decida activarlo:

1. Cloudflare Pages → proyecto `la-galiet-pedidos` → **Custom domains** → **Set up a custom domain** → escribir `pedidos.lagaliet.com`.
2. En el DNS del dominio `lagaliet.com` (donde esté gestionado el registrar): crear el CNAME que Cloudflare indique apuntando a `la-galiet-pedidos.pages.dev`.
3. Actualizar `og:url` y `canonical` en `index.html` reemplazando `la-galiet-pedidos.pages.dev` por `pedidos.lagaliet.com`. Push → redeploy automático.
4. Actualizar también la URL absoluta de `og:image` y `twitter:image` cuando se suba la imagen OG real.

La landing está cableada para que el cambio de dominio sea solo un find-replace + un commit. No hay que rehacer nada.

---

## 11. Qué falta antes de publicar

| Pendiente | Acción |
|-----------|--------|
| ~~Logo oficial~~ | ✅ Integrado: `assets/logo-la-galiet.png` |
| ~~Foto hero real~~ | ✅ Integrado: `assets/hero-galleta.jpg` |
| ~~3 fotos galería real~~ | ✅ Integrado: `assets/galeria-1.jpg`, `galeria-2.jpg`, `galeria-3.jpg` |
| Conversión a WebP | Pendiente — `sips` no exporta WebP. Si se necesita, usar Squoosh online o instalar `cwebp` |
| Imagen OG real | Crear `assets/og-la-galiet.jpg` 1200×630 + actualizar `og:image` y `twitter:image` (líneas 24 y 37 de `index.html`). Hoy sigue apuntando al SVG placeholder; **no romper hasta tener la OG real** |
| Subdominio final | Confirmar `pedidos.lagaliet.com` vs alternativa, y actualizar `og:url` + `canonical` |
| Instagram | Confirmar usuario `@lagaliet` o cambiarlo |
| WhatsApp | Si se usa: descomentar bloque del footer y reemplazar `57XXXXXXXXXX` por el número real |
| GA4 | Sigue **omitido** por decisión de proyecto (priorizar Meta). No reactivar salvo necesidad real. |
| Meta Pixel | ✅ Sigue instalado: ID `26565103016451603`, PageView + Click_Rappi/Click_DiDi/Lead/Outbound_Click activos |

---

## 12. Checklist antes de pauta

- [ ] Logo oficial reemplazado y se ve nítido en mobile y desktop
- [ ] Foto hero real (WebP, sin texto de placeholder visible)
- [ ] 3 fotos de galería reales (WebP, optimizadas)
- [ ] Imagen OG en JPG/PNG (no SVG) — validada en Facebook Debugger
- [ ] `og:url` y `canonical` con subdominio definitivo
- [ ] Probado en device físico iPhone (mobile-bar respetando safe area inferior)
- [ ] Probado clic Rappi → abre app Rappi
- [ ] Probado clic DiDi → abre app DiDi
- [ ] Verificado en Meta Events Manager: PageView llega + Click_Rappi/Click_DiDi/Lead/Outbound_Click llegan
- [ ] Lighthouse mobile ≥ 90 (Performance + Best Practices + SEO)

---

## 13. Stack y restricciones

- HTML + CSS + JS puro. Sin React, sin backend, sin librerías pesadas.
- Sin sliders, sin video pesado, sin popups, sin newsletter.
- Mobile-first desde 360px. Validado en 360 / 390 / 430 / 768 / 1024 / 1280 / 1440.
- Tipografías: Fraunces (titulares) + Inter (UI/cuerpo) — Google Fonts con `display=swap`.
- Paleta marca: crema `#F7EFE3`, petróleo `#0F4C5C`, chocolate `#3E2A20`, beige `#D4B483`, caramelo `#D9A24C`.
- Botones: Rappi `#FF4E1C` (dot circular) · DiDi `#FF7A1A` (dot rombo + borde sutil).
- Capturas responsive en `/screenshots/` (validación previa).

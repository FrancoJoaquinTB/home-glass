# Chrome Web Store Listing — Home Glass

> Last Updated: 2026-12-15

## Store Listing

**Extension Name** [REQUIRED]
Home Glass
<!-- Sale de _locales/*/messages.json (appName). Antes de publicar, busca «Home Glass» en la tienda para confirmar que no choca con otra extensión. -->

**Short Description** [REQUIRED]
No se escribe en el panel: la tienda usa la descripción del manifiesto, traducida en `_locales/<idioma>/messages.json` (`appDesc`, máx. 132 caracteres).

| Idioma | Descripción corta |
|---|---|
| en | Minimal new tab page with grouped shortcuts, quick filter, glass clock, themes and backgrounds. No accounts, no tracking. |
| es | Nueva pestaña minimalista con accesos directos agrupados, buscador, reloj de cristal, temas y fondos. Sin cuentas ni seguimiento. |
| pt | Novo separador minimalista com atalhos agrupados, filtro rápido, relógio de vidro, temas e fundos. Sem contas nem rastreio. |
| fr | Nouvel onglet minimaliste avec raccourcis groupés, filtre rapide, horloge en verre, thèmes et fonds. Sans compte ni pistage. |
| de | Schlichter neuer Tab mit gruppierten Verknüpfungen, Schnellfilter, Glasuhr, Designs und Hintergründen. Ohne Konto, ohne Tracking. |
| it | Nuova scheda essenziale con scorciatoie raggruppate, filtro rapido, orologio di vetro, temi e sfondi. Senza account, senza tracking. |

**Detailed Description — English (default)** [REQUIRED]
Home Glass turns every new tab into a calm, uncluttered page with your shortcuts grouped the way you think, a glass clock and an instant filter to reach any link in a second.

Features:
• Shortcuts organized in groups: add, edit, delete and reorder them by dragging.
• Instant filter: type in the filter box, move between results with the arrow keys and press Enter to open. While you are on the page, Ctrl+F (⌘F) or simply typing takes you there.
• A glass clock and today's date.
• Five color themes, dark and light.
• Backgrounds: solid colors, gradients, an image from a URL or your own photo.
• Built-in icons or each website's own icon, in the best quality available.
• Export and import your shortcuts and settings as a file.
• In English, Spanish, Portuguese, French, German and Italian.

How to use it:
1. Open a new tab.
2. Press the pencil (bottom right) to add or reorder shortcuts.
3. Press the settings button below it to change the language, theme, background, icons and your name.

Privacy:
Everything stays in your browser. No accounts, no analytics, no servers. Only if you choose to show website icons does the extension ask each of your saved websites for its icon.

Permissions:
• Replaces your new tab page — that is what the extension does.
• "Read and change all your data on all websites" is optional and only requested if you turn on "Website favicons" in Settings. It is used solely to find the icon of the websites you saved as shortcuts; pages are never changed and nothing is sent anywhere. Switching back to built-in icons removes this access.

Support:
Questions or ideas? Open an issue at [SUPPORT_URL].

**Detailed Description — Español** [RECOMMENDED]
Home Glass convierte cada pestaña nueva en una página tranquila y despejada, con tus accesos directos agrupados como tú quieras, un reloj de cristal y un buscador para llegar a cualquier enlace en un segundo.

Funciones:
• Accesos directos organizados en grupos: añade, edita, elimina y reordena arrastrando.
• Buscador al instante: escribe en el buscador, muévete entre resultados con las flechas y pulsa Enter para abrir. Estando en la página, Ctrl+F (⌘F) o simplemente escribir te lleva a él.
• Reloj de cristal y la fecha de hoy.
• Cinco temas de color, oscuros y claros.
• Fondos: colores sólidos, degradados, una imagen por URL o una foto tuya.
• Iconos propios o el icono de cada web, en la mejor calidad disponible.
• Exporta e importa tus accesos y ajustes en un archivo.
• En español, inglés, portugués, francés, alemán e italiano.

Cómo usarla:
1. Abre una pestaña nueva.
2. Pulsa el lápiz (abajo a la derecha) para añadir o reordenar accesos.
3. Pulsa el botón de ajustes, debajo, para cambiar idioma, tema, fondo, iconos y tu nombre.

Privacidad:
Todo se queda en tu navegador. Sin cuentas, sin analítica, sin servidores. Solo si eliges mostrar los iconos de las webs, la extensión pide su icono a cada web que has guardado.

Permisos:
• Sustituye la página de nueva pestaña: es lo que hace la extensión.
• «Leer y cambiar todos tus datos en todos los sitios web» es opcional y solo se pide si activas «Favicons de las webs» en Ajustes. Se usa únicamente para encontrar el icono de las webs que guardaste como accesos; nunca se modifican páginas ni se envía nada. Al volver a los iconos predefinidos se retira ese acceso.

Soporte:
¿Dudas o ideas? Abre una incidencia en [SUPPORT_URL].

<!-- Para pt/fr/de/it la tienda muestra la descripción en inglés si no se añade una traducción en el panel. -->

**Category** [REQUIRED]
Productivity → Tools

**Single Purpose** [REQUIRED]
Replaces the browser's new tab page with a page of grouped shortcuts, a filter and a clock.

**Primary Language** [REQUIRED]
English (con traducciones de la ficha en español)

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | icons/icon-128.png |
| Screenshot 1 [REQUIRED] | 1280×800 | ✅ Ready | store/screenshot-1.png |
| Screenshot 2 [RECOMMENDED] | 1280×800 | ✅ Ready | store/screenshot-2.png |
| Screenshot 3 [RECOMMENDED] | 1280×800 | ✅ Ready | store/screenshot-3.png |
| Small Promo Tile [RECOMMENDED] | 440×280 | ✅ Ready | store/promo-small-440x280.png |
| Marquee Promo Tile | 1400×560 | ✅ Ready | store/promo-marquee-1400x560.png |

### Screenshot Notes
1. Main page with the example shortcuts, Forest theme and gradient background (English).
2. Settings: name, language, themes, icons and backgrounds (English).
3. Light theme (Mist) with a solid background (English).

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `chrome_url_overrides.newtab` | manifest | This is the extension's single purpose: showing the user's grouped shortcuts page when they open a new tab. |
| `favicon` | permissions | Shows each website's icon next to its shortcut using the icons the browser has already stored, without fetching them from the internet. Only used when the user picks "Website favicons" in Settings. |
| `https://*/*`, `http://*/*` | optional_host_permissions | Optional, and only requested when the user turns on "Website favicons"; removed again when they switch back to built-in icons. It lets the extension read the page of each shortcut the user saved, to find the icon that page declares (for example in `<link rel="icon">`), because many websites do not keep it at the standard path. No other page is read or modified, no code is injected, and nothing is sent to third parties. The shortcuts can be any website the user chooses, so the origins cannot be narrowed in advance. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

Shortcuts and settings are kept only in the browser's local storage and are never transmitted. In the dashboard's data-use form, leave every data type unchecked.

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
<!-- TODO: publicar PRIVACY.md (GitHub Pages del repositorio una vez sea público, o un gist público) y pegar aquí la URL. -->

## Distribution

**Visibility**: Public
**Regions**: All regions
**Pricing**: Free

## Developer Info

**Publisher Name** [REQUIRED]
<!-- TODO -->

**Contact Email** [REQUIRED]
<!-- TODO: se muestra públicamente en la ficha; la cuenta de desarrollador debe verificarlo -->

**Support URL** [RECOMMENDED]
<!-- TODO: p. ej. https://github.com/FrancoJoaquinTB/home-glass/issues -->

**Homepage URL** [RECOMMENDED]
<!-- TODO: p. ej. https://github.com/FrancoJoaquinTB/home-glass -->

## Launch Checklist

0. [ ] Sustituir `[SUPPORT_URL]` en las dos descripciones.

1. [ ] Cuenta de desarrollador de Chrome Web Store (pago único de registro) con el correo de contacto verificado.
2. [ ] Rellenar los TODO de este archivo y de `PRIVACY.md` (editor, contacto, URL de la política).
3. [ ] Hacer público el repositorio y publicar `PRIVACY.md` (GitHub Pages) → URL de la política.
4. [ ] `./scripts/package.sh` → subir `dist/home-glass-v1.0.0.zip` en «New item».
5. [ ] Ficha: descripciones (en + es), categoría, capturas e imágenes promocionales de `store/`.
6. [ ] Pestaña Privacy: propósito único, justificación de cada permiso (tabla de arriba), «no recopila datos», URL de la política.
7. [ ] Distribución: pública, todas las regiones → Submit for review.
8. [ ] Microsoft Edge Add-ons (Partner Center): el mismo ZIP, textos e imágenes.

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-15 | First release: grouped shortcuts, filter, glass clock, themes, backgrounds, favicons, export/import; 6 languages. | Draft |

## Review Notes

### Known Issues / Limitations
- When a new tab opens, the browser puts the cursor in the address bar, so typing or Ctrl+F only reach the filter after the page has been clicked. Browsers do not let extensions take that focus.
- Firefox would need `browser_specific_settings` and has no `favicon` permission (favicons would come only from the standard paths).
- Clock is always 24-hour.

### Rejection History

# Chrome Web Store Listing — Inicio

> Last Updated: 2026-12-15

## Store Listing

**Extension Name** [REQUIRED]
Inicio
<!-- Nombre genérico: comprueba en la tienda que no choque con otra extensión; quizá «Inicio — Nueva pestaña». -->

**Short Description** [REQUIRED]
Nueva pestaña minimalista: tus accesos directos agrupados, buscador, reloj, temas y fondos. Sin cuentas ni seguimiento.

**Detailed Description** [REQUIRED]
Inicio convierte la pestaña nueva en una página limpia con tus accesos directos agrupados, un reloj y un buscador para llegar a cualquier enlace en segundos.

Funciones:
Accesos directos organizados en grupos; añade, edita, elimina y reordena arrastrando.
Buscador para filtrar: escribe, muévete con las flechas y pulsa Enter para abrir. Ctrl+F (⌘F) lo enfoca.
Reloj con dígitos de cristal y la fecha de hoy.
Cinco temas de color, oscuros y claros.
Fondos de color sólido, degradados, una imagen por URL o una foto de tu equipo.
Iconos propios o los favicons de cada web, en la mejor calidad disponible.
Exporta e importa tus accesos y ajustes en un archivo.

Cómo usarla:
1. Abre una pestaña nueva.
2. Pulsa el lápiz (abajo a la derecha) para añadir o reordenar accesos.
3. Pulsa el botón de ajustes, debajo, para cambiar tema, fondo, iconos y tu nombre.

Privacidad:
Todo se guarda en tu navegador. No hay cuentas, analítica ni servidores. Solo si eliges mostrar los favicons, la extensión pide su icono a las webs de tus accesos.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Sustituye la página de nueva pestaña por una página de accesos directos agrupados con buscador y reloj.

**Primary Language** [REQUIRED]
Spanish

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | icons/icon-128.png |
| Screenshot 1 [REQUIRED] | 1280×800 | ✅ Ready | store/screenshot-1.png |
| Screenshot 2 [RECOMMENDED] | 1280×800 | ✅ Ready | store/screenshot-2.png |
| Screenshot 3 [RECOMMENDED] | 1280×800 | ✅ Ready | store/screenshot-3.png |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Not created | |
| Marquee Promo Tile | 1400×560 | ⬜ Not created | |

### Screenshot Notes
1. Página principal con los accesos de ejemplo, tema Bosque y fondo degradado.
2. Diálogo de ajustes: temas, iconos y fondos.
3. Tema claro (Niebla) con fondo de color sólido.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `chrome_url_overrides.newtab` | manifest | Es la función de la extensión: mostrar la página de accesos directos al abrir una pestaña nueva. |
| `favicon` | permissions | Muestra el icono de cada web junto a su acceso directo usando los iconos que el navegador ya tiene guardados, sin pedirlos a internet. Solo se usa si la persona elige «Favicons de las webs» en Ajustes. |
| `https://*/*`, `http://*/*` | optional_host_permissions | Opcional y solo se pide cuando la persona activa «Favicons de las webs». Permite leer la página de cada acceso directo que ella misma ha guardado para encontrar el icono que declara (por ejemplo en `<link rel="icon">`), ya que muchas webs no lo tienen en la ruta estándar. No se lee ni modifica ninguna otra página, no se inyecta código y no se envía nada a terceros. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

Los accesos directos y ajustes se guardan solo en el almacenamiento local del navegador y nunca se transmiten.

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
<!-- Publica PRIVACY.md (p. ej. GitHub Pages del repositorio) y pega aquí la URL. -->

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
<!-- pendiente -->

**Contact Email** [REQUIRED]
<!-- pendiente: se muestra públicamente -->

**Support URL / Email** [RECOMMENDED]
<!-- p. ej. la página de Issues del repositorio -->

**Homepage URL** [RECOMMENDED]
<!-- p. ej. la URL del repositorio -->

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-15 | Primera versión: accesos agrupados, buscador, reloj, temas, fondos, favicons, exportar/importar. | Draft |

## Review Notes

### Known Issues / Limitations
- La interfaz está solo en español (sin `_locales`). Para otros mercados conviene añadir inglés.
- Edge Add-ons acepta el mismo ZIP. Firefox necesitaría `browser_specific_settings` y no tiene el permiso `favicon` (los favicons saldrían solo de las rutas estándar).

### Rejection History

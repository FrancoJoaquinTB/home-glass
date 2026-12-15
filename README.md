# Inicio

Extensión de navegador que sustituye la página de **nueva pestaña** por una página minimalista:

- Accesos directos agrupados, con añadir, editar, eliminar y reordenar arrastrando (accesos y grupos).
- Buscador para filtrar accesos, con navegación por flechas en 2D, `Enter` para abrir y `Ctrl/⌘ + F` para enfocarlo.
- Reloj de dígitos de cristal y fecha.
- Temas de color (oscuros y claros) que también cambian el favicon.
- Fondos: color sólido, degradados, imagen por URL o imagen propia.
- Iconos predefinidos o favicons de cada web (se elige el de más calidad).
- Exportar e importar accesos y ajustes en un archivo JSON.

Todo se guarda en el propio navegador; no hay servidores, cuentas ni analítica.

## Probarla en local

1. Abre `chrome://extensions` (o `brave://extensions`, `edge://extensions`).
2. Activa el **Modo de desarrollador**.
3. **Cargar descomprimida** → elige esta carpeta.
4. Abre una pestaña nueva.

Tras cambiar el código, pulsa ↻ en la tarjeta de la extensión.

> Los datos se guardan por extensión: si cargas la extensión desde otra carpeta, el navegador la trata como otra distinta y empieza vacía. Usa **Ajustes → Exportar** antes y **Importar** después.

## Estructura

| Archivo | Qué hace |
|---|---|
| `manifest.json` | Manifiesto MV3: sustituye la nueva pestaña. |
| `index.html` | Marcado y estilos (temas en variables CSS `[data-theme]`). |
| `app.js` | Lógica: accesos, buscador, arrastrar, diálogos, temas, fondos, favicons, reloj. |
| `theme.js` | Aplica el tema guardado antes del primer pintado. |
| `icons/` | Iconos de la extensión (16, 32, 48 y 128 px). |

## Empaquetar

```sh
./scripts/package.sh   # crea dist/inicio-vX.Y.Z.zip
```

La ficha y lo necesario para publicar están en [`CHROMEWEBSTORE.md`](CHROMEWEBSTORE.md); la política de privacidad en [`PRIVACY.md`](PRIVACY.md).

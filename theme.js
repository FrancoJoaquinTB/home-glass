// Aplica el tema guardado antes del primer pintado, para que no parpadee el de por defecto
try {
  const t = JSON.parse(localStorage.getItem('inicio.v1') || '{}').theme;
  if (t) document.documentElement.dataset.theme = t;
} catch { /* sin datos: tema por defecto */ }

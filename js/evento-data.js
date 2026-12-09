/* ==========================================================================
   INTERRUPTOR MAESTRO DE EVENTOS — LEXIE KOISHIRO
   Cambia activo: true para encender el farol en eventos.html y la estrella
   ritual en index.html. Cuando pase fechaISO, volverá solo a reposo.
   ========================================================================== */
window.EVENTO_RITUAL = {
    activo: true, // <--- Cámbialo a true para probarlo (y regrésalo a false cuando termines la prueba)
    fechaISO: "2026-12-20",
    kicker: "PRÓXIMA INVOCACIÓN",
    titulo: "Ritual de Invierno: El Espejo de Obsidiana",
    fechaTexto: "20 de Diciembre, 2026 • 19:30 hrs",
    sede: "Galería Canalla • Nezahualcóyotl, EDOMEX",
    mapaUrl: "https://maps.google.com/?q=Nezahualcoyotl+Estado+de+Mexico",
    acceso: "Cooperación consciente • Cupo limitado",
    descripcion: "Acción escénica y ritual sonoro sobre el umbral entre el cuerpo y la sombra. Una invocación íntima antes del cierre de ciclo.",
    posterImg: "img/paimon_revelado.png", // <--- Imagen de prueba que ya existe en tu carpeta img/
    whatsappNumero: "5215500000000",
    whatsappTexto: "Hola Lexie, quisiera reservar lugar para el próximo evento."
};
/* Función compartida para validar si el evento está vigente hoy */
window.isEventoVigente = function () {
    const ev = window.EVENTO_RITUAL;
    if (!ev || !ev.activo) return false;
    if (!ev.fechaISO) return true;

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const [y, m, d] = ev.fechaISO.split("-").map(Number);
    const fechaEvento = new Date(y, m - 1, d, 23, 59, 59);
    return hoy <= fechaEvento;
};

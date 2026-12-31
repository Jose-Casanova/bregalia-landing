// Todo lo que se cambia a mano está aquí: tiempos de cada escena y archivos de vídeo.
// Los tiempos salen del guion (unos 52 s). Cuando llegue el vídeo del avatar se ajustan
// a sus frases reales.

export const FPS = 30;
const s = (seconds: number) => Math.round(seconds * FPS);

export const SCENES = {
    saludo: { from: 0, dur: s(5) },
    problema: { from: s(5), dur: s(8) },
    quien: { from: s(13), dur: s(5) },
    fichar: { from: s(18), dur: s(6) },
    corregir: { from: s(24), dur: s(9) },
    informes: { from: s(33), dur: s(7) },
    precio: { from: s(40), dur: s(6) },
    despedida: { from: s(46), dur: s(3) },
    cierre: { from: s(49), dur: s(3) },
} as const;

export const TOTAL_FRAMES = SCENES.cierre.from + SCENES.cierre.dur;

// Vídeo del avatar de HeyGen (1920x1080, con su voz), en public/. null = hueco de muestra.
export const AVATAR_SRC: string | null = null; // p. ej. "avatar.mp4"

// Grabaciones de pantalla de la app, en public/grabaciones/. null = hueco de muestra.
export type Grabacion = { n: number; titulo: string; src: string | null; movil?: boolean };

export const GRABACIONES: Record<string, Grabacion> = {
    panel: { n: 1, titulo: "Panel de la empresa con los fichajes del día", src: null },
    ficharMovil: { n: 2, titulo: "Fichar desde el móvil", src: null, movil: true },
    solicitud: { n: 3, titulo: "La empresa envía la solicitud de cambio", src: null },
    firma: { n: 4, titulo: "El trabajador la aprueba con su firma", src: null, movil: true },
    historial: { n: 5, titulo: "Historial: versión original y modificada", src: null },
    informe: { n: 6, titulo: "Exportar el informe PDF y comprobar su código", src: null },
    inspeccion: { n: 7, titulo: "Vista de solo lectura de la Inspección", src: null },
};

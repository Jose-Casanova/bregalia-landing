// Todo lo que se cambia a mano está aquí: tiempos de cada escena y archivos de vídeo.
// Tiempos ajustados a las pausas de la voz del avatar (vídeo de HeyGen de 49,2 s).

export const FPS = 30;
const s = (seconds: number) => Math.round(seconds * FPS);

export const SCENES = {
    saludo: { from: 0, dur: s(8.0) }, // «Hola, somos Bregalia… por WhatsApp.»
    problema: { from: s(8.0), dur: s(7.6) }, // «El papel es gratis… las horas.»
    quien: { from: s(15.6), dur: s(5.2) }, // «Da igual… setenta.»
    fichar: { from: s(20.8), dur: s(4.9) }, // «Con Bregalia… o un kiosco.»
    corregir: { from: s(25.7), dur: s(7.0) }, // «¿Alguien olvidó fichar?… Nada se borra.»
    informes: { from: s(32.7), dur: s(5.8) }, // «Sacas informes… a distancia.»
    precio: { from: s(38.5), dur: s(7.1) }, // «Una prueba sólida… al mes.»
    despedida: { from: s(45.6), dur: s(3.7) }, // «Pide una demo… ¡Hasta pronto!»
    cierre: { from: s(49.3), dur: s(3.0) }, // sin voz
} as const;

// Cortes dentro de las escenas con varias grabaciones (segundos desde el inicio de la escena).
export const CORTES = {
    corregir: [s(3.0), s(4.6)], // solicitud → firma → historial
    informes: [s(2.9)], // informe → Inspección
};

// Momentos (segundos desde el inicio de la escena) en que aparece cada tarjeta o etiqueta, al oír su palabra.
export const MARCAS = {
    problemaLinea2: s(1.0),
    tarjetas: [s(2.8), s(3.9), s(5.2)], // inspección · reclamación · juicio
    fichajes: [s(3.2), s(3.7), s(4.2)], // móvil · ordenador · kiosco
};

export const TOTAL_FRAMES = SCENES.cierre.from + SCENES.cierre.dur;

// Vídeo del avatar de HeyGen (1920x1080, con su voz), en public/. null = hueco de muestra.
export const AVATAR_SRC: string | null = "avatar.mp4";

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

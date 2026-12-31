# Vídeo de presentación de Bregalia

Proyecto de Remotion, aparte de la web (la web no lo usa ni lo compila). Sigue el estilo del vídeo de Turnogestion:
avatar a pantalla completa al saludar y despedirse, en burbuja el resto, titulares animados, tarjetas,
grabaciones de la app con zoom suave y cierre con logo y botón.

## Cómo se usa

```bash
cd video
npm install
npm run studio   # vista previa en el navegador
npm run render   # genera out/bregalia-presentacion.mp4
```

## Qué hay que poner

- **Avatar (HeyGen):** copiar el vídeo a `public/avatar.mp4` y poner `AVATAR_SRC = "avatar.mp4"` en `src/config.ts`.
- **Grabaciones de la app:** copiarlas a `public/grabaciones/` y poner el nombre de cada una en `GRABACIONES`
  (`src/config.ts`). Mientras falte alguna, se ve un hueco rayado con su número y lo que debe mostrar.
- **Tiempos:** `SCENES` en `src/config.ts`. Se ajustan a las frases reales del avatar.

Los vídeos no se suben al repositorio (pesan mucho); el MP4 final irá a `public/video/` de la web.

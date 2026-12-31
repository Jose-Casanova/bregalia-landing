import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AVATAR_SRC, SCENES } from "../config";
import { C, body, heading } from "../theme";
import { ease } from "./ui";

// El avatar es un único vídeo continuo (su voz guía todo el montaje).
// A pantalla completa en el saludo y la despedida; en burbuja redonda el resto; oculto en el cierre.
const T = 14; // fotogramas de transición
const BUBBLE = { size: 230, right: 56, bottom: 56 };

const fullAt = (f: number) => {
    const a = SCENES.saludo;
    const b = SCENES.despedida;
    const ramp = (start: number, end: number) =>
        interpolate(f, [start - T, start, end - T, end], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ease,
        });
    // Al principio ya está a pantalla completa (sin rampa de entrada).
    const first = interpolate(f, [a.from + a.dur - T, a.from + a.dur], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: ease,
    });
    return Math.max(first, ramp(b.from + T, b.from + b.dur + T));
};

const Placeholder: React.FC<{ full: number }> = ({ full }) => (
    <AbsoluteFill
        style={{
            background: `linear-gradient(160deg, #2a2233 0%, #3b2f45 55%, #1f2a30 100%)`,
            display: "grid",
            placeItems: "center",
        }}
    >
        <div style={{ textAlign: "center", color: "white" }}>
            <div
                style={{
                    width: 260,
                    height: 260,
                    margin: "0 auto",
                    borderRadius: "50%",
                    background: `${C.primary}88`,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: heading,
                    fontSize: 120,
                    fontWeight: 600,
                }}
            >
                A
            </div>
            <div style={{ opacity: full, fontFamily: body, fontSize: 40, marginTop: 30 }}>
                Avatar de HeyGen (vídeo pendiente)
            </div>
        </div>
    </AbsoluteFill>
);

export const Avatar: React.FC = () => {
    const f = useCurrentFrame();
    const end = SCENES.cierre.from;
    const full = fullAt(f);
    const hide = interpolate(f, [end - 4, end + 6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    const W = 1920;
    const H = 1080;
    const size = interpolate(full, [0, 1], [BUBBLE.size, W]);
    const height = interpolate(full, [0, 1], [BUBBLE.size, H]);
    const left = interpolate(full, [0, 1], [W - BUBBLE.right - BUBBLE.size, 0]);
    const top = interpolate(full, [0, 1], [H - BUBBLE.bottom - BUBBLE.size, 0]);
    const vw = interpolate(full, [0, 1], [BUBBLE.size * 3.6, W]);
    const radius = interpolate(full, [0, 1], [BUBBLE.size / 2, 0]);

    return (
        <div
            style={{
                position: "absolute",
                left,
                top,
                width: size,
                height,
                borderRadius: radius,
                overflow: "hidden",
                opacity: hide,
                border: full < 0.98 ? "6px solid white" : "none",
                boxShadow: full < 0.98 ? "0 16px 40px rgba(15,23,42,0.28)" : "none",
            }}
        >
            {/* En la burbuja el vídeo se amplía para que la cara la llene (en el de HeyGen la cara está al 22 % de alto). */}
            <div
                style={{
                    position: "absolute",
                    width: vw,
                    height: vw * (9 / 16),
                    left: (size - vw) / 2,
                    top: interpolate(full, [0, 1], [BUBBLE.size / 2 - vw * (9 / 16) * 0.22, 0]),
                }}
            >
                {AVATAR_SRC ? (
                    <OffthreadVideo
                        src={staticFile(AVATAR_SRC)}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                ) : (
                    <Placeholder full={full} />
                )}
            </div>
        </div>
    );
};

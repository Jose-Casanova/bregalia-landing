import React from "react";
import {
    AbsoluteFill,
    Easing,
    Img,
    OffthreadVideo,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";
import { C, body, heading } from "../theme";
import type { Grabacion } from "../config";

export const ease = Easing.bezier(0.22, 1, 0.36, 1);

// Entrada suave: 0 → 1 a partir del fotograma `delay` (relativo a la secuencia).
export const useIn = (delay = 0, dur = 18) => {
    const frame = useCurrentFrame();
    return interpolate(frame - delay, [0, dur], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: ease,
    });
};

// Fondo claro con dos manchas de color de la marca, como el de Turnogestion.
export const Background: React.FC = () => {
    const frame = useCurrentFrame();
    const drift = Math.sin(frame / 90) * 40;
    return (
        <AbsoluteFill style={{ background: C.paper }}>
            <div
                style={{
                    position: "absolute",
                    width: 1100,
                    height: 1100,
                    left: -300 + drift,
                    top: -450,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${C.primary}22 0%, transparent 65%)`,
                }}
            />
            <div
                style={{
                    position: "absolute",
                    width: 1200,
                    height: 1200,
                    right: -400 - drift,
                    bottom: -600,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${C.secondary}2e 0%, transparent 65%)`,
                }}
            />
        </AbsoluteFill>
    );
};

export const Logo: React.FC<{ width: number }> = ({ width }) => (
    <Img src={staticFile("logo.svg")} style={{ width, display: "block" }} />
);

// Logo en tarjeta blanca, abajo a la derecha, sobre el avatar a pantalla completa.
export const LogoBadge: React.FC = () => {
    const p = useIn(8);
    return (
        <div
            style={{
                position: "absolute",
                right: 60,
                bottom: 60,
                padding: "18px 26px",
                background: "rgba(255,255,255,0.94)",
                borderRadius: 18,
                boxShadow: "0 12px 40px rgba(15,23,42,0.18)",
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
            }}
        >
            <Logo width={230} />
        </div>
    );
};

// Rótulo blanco abajo a la izquierda que resume la frase.
export const Caption: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
    const p = useIn(delay, 14);
    return (
        <div
            style={{
                position: "absolute",
                left: 60,
                bottom: 70,
                maxWidth: 900,
                padding: "18px 30px",
                background: "white",
                borderRadius: 14,
                boxShadow: "0 10px 30px rgba(15,23,42,0.15)",
                fontFamily: heading,
                fontWeight: 600,
                fontSize: 40,
                color: C.ink,
                opacity: p,
                transform: `translateY(${(1 - p) * 16}px)`,
            }}
        >
            {text}
        </div>
    );
};

// Titular que aparece palabra a palabra. Las palabras entre * van en color de marca.
export const Title: React.FC<{ text: string; delay?: number; size?: number; align?: "left" | "center" }> = ({
    text,
    delay = 0,
    size = 84,
    align = "left",
}) => {
    const frame = useCurrentFrame();
    const words = text.split(" ");
    return (
        <div
            style={{
                fontFamily: heading,
                fontWeight: 700,
                fontSize: size,
                lineHeight: 1.1,
                letterSpacing: -1.5,
                color: C.ink,
                textAlign: align,
            }}
        >
            {words.map((w, i) => {
                const brand = w.startsWith("*");
                const clean = w.replace(/\*/g, "");
                const p = interpolate(frame - delay - i * 4, [0, 12], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: ease,
                });
                return (
                    <span
                        key={i}
                        style={{
                            display: "inline-block",
                            marginRight: size * 0.25,
                            opacity: p,
                            transform: `translateY(${(1 - p) * size * 0.35}px)`,
                            color: brand ? C.primary : undefined,
                        }}
                    >
                        {clean}
                    </span>
                );
            })}
        </div>
    );
};

export const Card: React.FC<{
    icon: React.ReactNode;
    title: string;
    sub?: string;
    delay?: number;
    width?: number;
}> = ({ icon, title, sub, delay = 0, width = 460 }) => {
    const { fps } = useVideoConfig();
    const frame = useCurrentFrame();
    const p = spring({ frame: frame - delay, fps, config: { damping: 18, mass: 0.7 } });
    return (
        <div
            style={{
                width,
                display: "flex",
                gap: 22,
                alignItems: "center",
                padding: "26px 30px",
                background: "white",
                borderRadius: 20,
                border: `1px solid ${C.line}`,
                boxShadow: "0 14px 40px rgba(15,23,42,0.08)",
                opacity: Math.min(1, p * 1.4),
                transform: `translateY(${(1 - p) * 30}px) scale(${0.96 + p * 0.04})`,
            }}
        >
            <div
                style={{
                    width: 64,
                    height: 64,
                    flexShrink: 0,
                    borderRadius: 16,
                    display: "grid",
                    placeItems: "center",
                    background: `${C.primary}14`,
                    color: C.primary,
                }}
            >
                {icon}
            </div>
            <div>
                <div style={{ fontFamily: heading, fontWeight: 600, fontSize: 32, color: C.ink, whiteSpace: "nowrap" }}>{title}</div>
                {sub ? (
                    <div style={{ fontFamily: body, fontSize: 24, color: C.muted, marginTop: 4 }}>{sub}</div>
                ) : null}
            </div>
        </div>
    );
};

// Hueco para una grabación que aún no está: se ve dónde irá y qué debe mostrar.
const Hueco: React.FC<{ g: Grabacion }> = ({ g }) => (
    <AbsoluteFill
        style={{
            background: `repeating-linear-gradient(135deg, #f1f5f9 0 22px, #e9eef4 22px 44px)`,
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            padding: 40,
        }}
    >
        <div>
            <div style={{ fontFamily: body, fontSize: g.movil ? 26 : 30, color: C.muted, fontWeight: 600 }}>
                GRABACIÓN {g.n}
            </div>
            <div
                style={{
                    fontFamily: heading,
                    fontSize: g.movil ? 34 : 46,
                    color: C.ink,
                    fontWeight: 600,
                    marginTop: 10,
                    maxWidth: 900,
                }}
            >
                {g.titulo}
            </div>
        </div>
    </AbsoluteFill>
);

const Contenido: React.FC<{ g: Grabacion; startFrom?: number }> = ({ g, startFrom = 0 }) =>
    g.src ? (
        <OffthreadVideo
            src={staticFile(`grabaciones/${g.src}`)}
            muted
            startFrom={startFrom}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
    ) : (
        <Hueco g={g} />
    );

// Ventana de navegador con la grabación y un zoom lento hacia `focus` (en %).
export const BrowserShot: React.FC<{
    g: Grabacion;
    dur: number;
    zoom?: number;
    focus?: [number, number];
}> = ({ g, dur, zoom = 1.12, focus = [50, 50] }) => {
    const frame = useCurrentFrame();
    const enter = useIn(0, 16);
    const z = interpolate(frame, [0, dur], [1, zoom], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
    return (
        <AbsoluteFill style={{ padding: "70px 150px 150px", opacity: enter }}>
            <div
                style={{
                    flex: 1,
                    borderRadius: 18,
                    overflow: "hidden",
                    background: "white",
                    boxShadow: "0 30px 80px rgba(15,23,42,0.18)",
                    border: `1px solid ${C.line}`,
                    display: "flex",
                    flexDirection: "column",
                    transform: `translateY(${(1 - enter) * 30}px)`,
                }}
            >
                <div
                    style={{
                        height: 44,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        padding: "0 18px",
                        background: "#f8fafc",
                        borderBottom: `1px solid ${C.line}`,
                    }}
                >
                    {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                        <div key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c }} />
                    ))}
                    <div
                        style={{
                            marginLeft: 20,
                            padding: "5px 16px",
                            borderRadius: 8,
                            background: "white",
                            border: `1px solid ${C.line}`,
                            fontFamily: body,
                            fontSize: 17,
                            color: C.muted,
                        }}
                    >
                        bregalia.app
                    </div>
                </div>
                <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
                    <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${focus[0]}% ${focus[1]}%` }}>
                        <Contenido g={g} />
                    </AbsoluteFill>
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Teléfono con la grabación del móvil.
export const Phone: React.FC<{ g: Grabacion; height?: number; delay?: number }> = ({ g, height = 860, delay = 0 }) => {
    const { fps } = useVideoConfig();
    const frame = useCurrentFrame();
    const p = spring({ frame: frame - delay, fps, config: { damping: 20 } });
    const width = height * 0.49;
    return (
        <div
            style={{
                width,
                height,
                borderRadius: 62,
                background: "#0b1220",
                padding: 14,
                boxShadow: "0 40px 90px rgba(15,23,42,0.30)",
                transform: `translateY(${(1 - p) * 120}px) rotate(${(1 - p) * -4}deg)`,
                opacity: Math.min(1, p * 1.5),
            }}
        >
            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 50, overflow: "hidden" }}>
                <Contenido g={g} />
            </div>
        </div>
    );
};

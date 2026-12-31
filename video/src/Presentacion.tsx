import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Building2, Coffee, FileSearch, Gavel, Landmark, Laptop, Monitor, Smartphone, Users } from "lucide-react";
import { CORTES, GRABACIONES as G, MARCAS, SCENES } from "./config";
import { Avatar } from "./components/Avatar";
import { Background, BrowserShot, Caption, Card, Logo, LogoBadge, Phone, Title, useIn } from "./components/ui";
import { C, body, heading } from "./theme";

const Seq: React.FC<{ s: { from: number; dur: number }; children: React.ReactNode }> = ({ s, children }) => (
    <Sequence from={s.from} durationInFrames={s.dur}>
        {children}
    </Sequence>
);

const Center: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
    <AbsoluteFill style={{ padding: "110px 150px", ...style }}>{children}</AbsoluteFill>
);

// Escena 1 · Saludo: el avatar ocupa la pantalla; aquí solo el logo y el rótulo.
const Saludo = () => (
    <>
        <LogoBadge />
        <Caption text="¿Todavía en papel?" delay={75} />
    </>
);

// Escena 2 · El problema.
const Problema = () => (
    <Center style={{ justifyContent: "center", paddingBottom: 200 }}>
        <Title text="El papel es gratis…" />
        <div style={{ height: 10 }} />
        <Title text="…hasta el día que *lo *necesitas." delay={MARCAS.problemaLinea2} />
        <div style={{ display: "flex", gap: 28, marginTop: 70 }}>
            <Card icon={<Landmark size={34} />} title="Inspección de Trabajo" delay={MARCAS.tarjetas[0]} width={560} />
            <Card icon={<FileSearch size={34} />} title="Reclamación de horas" delay={MARCAS.tarjetas[1]} width={540} />
            <Card icon={<Gavel size={34} />} title="Juicio laboral" delay={MARCAS.tarjetas[2]} width={400} />
        </div>
    </Center>
);

// Escena 3 · Para quién: Luis y Carmen a la vez.
const Quien = () => (
    <Center style={{ justifyContent: "center", paddingBottom: 200 }}>
        <Title text="Seis personas *o *setenta." />
        <div style={{ display: "flex", gap: 32, marginTop: 60 }}>
            <Card icon={<Coffee size={34} />} title="Carmen" sub="Cafetería · 6 personas" delay={20} width={520} />
            <Card icon={<Building2 size={34} />} title="Luis" sub="Empresa de servicios · 70 personas" delay={30} width={620} />
        </div>
    </Center>
);

// Escena 4 · Fichar en un segundo.
const Chip: React.FC<{ icon: React.ReactNode; text: string; delay: number }> = ({ icon, text, delay }) => {
    const p = useIn(delay, 14);
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 24px",
                borderRadius: 999,
                background: "white",
                border: `1px solid ${C.line}`,
                fontFamily: body,
                fontWeight: 600,
                fontSize: 28,
                color: C.ink,
                opacity: p,
                transform: `translateY(${(1 - p) * 14}px)`,
            }}
        >
            <span style={{ color: C.primary, display: "flex" }}>{icon}</span>
            {text}
        </div>
    );
};

const Fichar = () => (
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 150px", gap: 110 }}>
        <Phone g={G.ficharMovil} height={880} />
        <div>
            <Title text="Fichar, en *un *segundo." size={90} delay={10} />
            <div style={{ display: "flex", gap: 18, marginTop: 44 }}>
                <Chip icon={<Smartphone size={28} />} text="Móvil" delay={MARCAS.fichajes[0]} />
                <Chip icon={<Laptop size={28} />} text="Ordenador" delay={MARCAS.fichajes[1]} />
                <Chip icon={<Monitor size={28} />} text="Kiosco" delay={MARCAS.fichajes[2]} />
            </div>
        </div>
    </AbsoluteFill>
);

// Escena 5 · Corregir un olvido: solicitud, firma e historial.
const Corregir = () => {
    const d = SCENES.corregir.dur;
    const a = CORTES.corregir[0];
    const b = CORTES.corregir[1] - CORTES.corregir[0];
    return (
        <>
            <Sequence durationInFrames={a}>
                <BrowserShot g={G.solicitud} dur={a} focus={[60, 40]} />
                <Caption text="La empresa propone el cambio…" delay={10} />
            </Sequence>
            <Sequence from={a} durationInFrames={b}>
                <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 150px", gap: 110 }}>
                    <Phone g={G.firma} height={860} />
                    <Title text="…el trabajador *lo *firma." size={84} delay={12} />
                </AbsoluteFill>
            </Sequence>
            <Sequence from={a + b} durationInFrames={d - a - b}>
                <BrowserShot g={G.historial} dur={d - a - b} focus={[50, 45]} />
                <Caption text="Se guardan las dos versiones. Nada se borra." delay={8} />
            </Sequence>
        </>
    );
};

// Escena 6 · Informes verificables y acceso de la Inspección.
const Informes = () => {
    const d = SCENES.informes.dur;
    const a = CORTES.informes[0];
    return (
        <>
            <Sequence durationInFrames={a}>
                <BrowserShot g={G.informe} dur={a} focus={[70, 35]} />
                <Caption text="Informes verificables." delay={8} />
            </Sequence>
            <Sequence from={a} durationInFrames={d - a}>
                <BrowserShot g={G.inspeccion} dur={d - a} />
                <Caption text="La Inspección, en solo lectura." delay={8} />
            </Sequence>
        </>
    );
};

// Escena 7 · Precio.
const Precio = () => {
    const p = useIn(6, 20);
    const frame = useCurrentFrame();
    const n = Math.round(interpolate(frame, [10, 40], [0, 25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    return (
        <Center style={{ alignItems: "center", justifyContent: "center" }}>
            <Title text="Protege a la empresa *y *al *trabajador." size={64} align="center" />
            <div
                style={{
                    marginTop: 54,
                    padding: "46px 80px",
                    background: "white",
                    borderRadius: 28,
                    border: `1px solid ${C.line}`,
                    boxShadow: "0 30px 80px rgba(147,39,143,0.14)",
                    textAlign: "center",
                    opacity: p,
                    transform: `scale(${0.94 + p * 0.06})`,
                }}
            >
                <div style={{ fontFamily: body, fontSize: 30, color: C.muted, fontWeight: 500 }}>Desde</div>
                <div style={{ fontFamily: heading, fontWeight: 700, fontSize: 150, color: C.primary, lineHeight: 1 }}>
                    {n} €<span style={{ fontSize: 56, color: C.ink }}>/mes</span>
                </div>
                <div
                    style={{
                        display: "flex",
                        gap: 14,
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop: 22,
                        fontFamily: body,
                        fontSize: 28,
                        color: C.ink,
                    }}
                >
                    <Users size={28} color={C.secondary} /> Hasta 5 personas · Todo incluido · Impuestos aparte
                </div>
            </div>
        </Center>
    );
};

// Escena 9 · Cierre.
const Cierre = () => {
    const p = useIn(4, 20);
    const btn = useIn(26, 16);
    return (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ opacity: p, transform: `scale(${0.92 + p * 0.08})` }}>
                <Logo width={520} />
            </div>
            <div style={{ height: 30 }} />
            <Title text="Registro de jornada sencillo, *pero *completo." size={56} align="center" delay={14} />
            <div
                style={{
                    marginTop: 46,
                    padding: "22px 44px",
                    borderRadius: 14,
                    background: C.primary,
                    color: "white",
                    fontFamily: body,
                    fontWeight: 600,
                    fontSize: 32,
                    boxShadow: "0 16px 40px rgba(147,39,143,0.35)",
                    opacity: btn,
                    transform: `translateY(${(1 - btn) * 14}px)`,
                }}
            >
                Solicita una demo
            </div>
        </AbsoluteFill>
    );
};

export const Presentacion: React.FC = () => (
    <AbsoluteFill style={{ background: C.paper }}>
        <Background />
        <Seq s={SCENES.problema}>
            <Problema />
        </Seq>
        <Seq s={SCENES.quien}>
            <Quien />
        </Seq>
        <Seq s={SCENES.fichar}>
            <Fichar />
        </Seq>
        <Seq s={SCENES.corregir}>
            <Corregir />
        </Seq>
        <Seq s={SCENES.informes}>
            <Informes />
        </Seq>
        <Seq s={SCENES.precio}>
            <Precio />
        </Seq>
        <Seq s={SCENES.cierre}>
            <Cierre />
        </Seq>
        <Avatar />
        <Seq s={SCENES.saludo}>
            <Saludo />
        </Seq>
        <Seq s={SCENES.despedida}>
            <LogoBadge />
        </Seq>
    </AbsoluteFill>
);

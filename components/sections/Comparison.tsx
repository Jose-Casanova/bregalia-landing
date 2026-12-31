import { Check, Minus, X } from "lucide-react";
import { MotionDiv } from "@/components/ui/MotionDiv";

type Value = "si" | "no" | "depende";

type Row = {
    label: string;
    paper: Value;
    basic: Value;
    bregalia: Value;
    paperNote?: string;
    basicNote?: string;
};

const rows: Row[] = [
    { label: "Fichaje en el momento, desde el móvil o el ordenador", paper: "no", paperNote: "Se rellena después", basic: "si", bregalia: "si" },
    { label: "Correcciones con acuerdo: la empresa solicita el cambio y el trabajador lo aprueba con su firma", paper: "no", paperNote: "Tachón o típex", basic: "depende", bregalia: "si" },
    { label: "Se guardan el registro original y el corregido, sin poder borrar ninguno", paper: "no", basic: "depende", bregalia: "si" },
    { label: "Horas extra, pausas y vacaciones calculadas solas", paper: "no", basic: "depende", bregalia: "si" },
    { label: "Consulta para la empresa, el trabajador, sus representantes y la Inspección", paper: "no", paperNote: "Buscar y fotocopiar", basic: "depende", bregalia: "si" },
    { label: "Datos cifrados", paper: "no", basic: "depende", bregalia: "si" },
    { label: "Fichajes sellados con blockchain", paper: "no", basic: "depende", basicNote: "Poco habitual", bregalia: "si" },
    { label: "Informes verificables con código propio", paper: "no", basic: "depende", basicNote: "Poco habitual", bregalia: "si" },
];

function Cell({ value, note }: { value: Value; note?: string }) {
    const icon =
        value === "si" ? (
            <Check className="w-5 h-5 text-emerald-600" aria-label="Sí" />
        ) : value === "no" ? (
            <X className="w-5 h-5 text-red-500" aria-label="No" />
        ) : (
            <Minus className="w-5 h-5 text-amber-500" aria-label="Depende" />
        );
    const text = note ?? (value === "depende" ? "Depende de la app" : undefined);
    return (
        <td className="px-3 py-4 text-center align-middle">
            <div className="flex flex-col items-center gap-1">
                {icon}
                {text && <span className="text-xs text-slate-500">{text}</span>}
            </div>
        </td>
    );
}

export function Comparison() {
    return (
        <section id="comparativa" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <MotionDiv>
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 tracking-tight text-slate-900">
                            No todos los sistemas de control horario son iguales
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            Fichar es fácil. Lo difícil es poder demostrar, años después, que tus registros son fiables: ante
                            una inspección, una auditoría o un juicio laboral en el que alguien diga que las horas se
                            cambiaban a mano.
                        </p>
                    </div>
                </MotionDiv>

                <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                    <table className="w-full min-w-[640px] text-sm md:text-base">
                        <thead>
                            <tr className="bg-slate-50 text-slate-900">
                                <th className="px-4 py-4 text-left font-semibold"></th>
                                <th className="px-3 py-4 font-semibold">Papel o WhatsApp</th>
                                <th className="px-3 py-4 font-semibold">App básica de fichaje</th>
                                <th className="px-3 py-4 font-semibold text-primary bg-primary/5">Bregalia</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {rows.map((row) => (
                                <tr key={row.label}>
                                    <th scope="row" className="px-4 py-4 text-left font-medium text-slate-700">
                                        {row.label}
                                    </th>
                                    <Cell value={row.paper} note={row.paperNote} />
                                    <Cell value={row.basic} note={row.basicNote} />
                                    <td className="px-3 py-4 text-center align-middle bg-primary/5">
                                        <Check className="w-5 h-5 text-primary mx-auto" aria-label="Sí" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="max-w-4xl mx-auto mt-6 text-sm text-slate-500 leading-relaxed">
                    Informes verificables: al exportar un informe, Bregalia guarda una copia y le pone un código único. Con
                    ese código, la app localiza la copia y la compara con el PDF: si alguien ha cambiado cualquier dato del
                    documento, se detecta.
                </p>
            </div>
        </section>
    );
}

import { homeFaq } from "@/lib/faq";

export function Faq() {
    return (
        <section id="preguntas" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 tracking-tight text-slate-900">
                        Preguntas frecuentes sobre el control horario
                    </h2>
                </div>
                <div className="space-y-4">
                    {homeFaq.map((item) => (
                        <details
                            key={item.question}
                            className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 open:bg-white open:shadow-sm"
                        >
                            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-lg font-semibold text-slate-900">
                                <h3>{item.question}</h3>
                                <span className="text-primary text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="mt-4 text-slate-600 leading-relaxed">{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

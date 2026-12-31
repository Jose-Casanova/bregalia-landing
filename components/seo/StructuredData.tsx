import React from "react";
import { homeFaq } from "@/lib/faq";

const SITE_URL = "https://bregalia.es";

function JsonLd({ data }: { data: object }) {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Datos de la marca y del sitio: se incluyen en todas las páginas. */
export function StructuredData() {
    const organizationData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Bregalia",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        description: "Software de control horario y registro de jornada para pequeñas y medianas empresas.",
    };

    const websiteData = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Bregalia",
        url: SITE_URL,
        inLanguage: "es-ES",
        publisher: { "@id": `${SITE_URL}/#organization` },
    };

    return (
        <>
            <JsonLd data={organizationData} />
            <JsonLd data={websiteData} />
        </>
    );
}

/** Datos del producto y preguntas frecuentes: solo en la portada. */
export function HomeStructuredData() {
    const softwareApplicationData = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Bregalia",
        url: SITE_URL,
        operatingSystem: "Web",
        applicationCategory: "BusinessApplication",
        inLanguage: "es-ES",
        description:
            "Software de control horario para pymes: fichaje desde el móvil, registro de jornada protegido con blockchain e informes para la Inspección de Trabajo.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: {
            "@type": "Offer",
            price: "25",
            priceCurrency: "EUR",
            priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: "25",
                priceCurrency: "EUR",
                unitText: "MONTH",
                valueAddedTaxIncluded: false,
            },
            url: `${SITE_URL}/#precios`,
            description:
                "Cuota base mensual, impuestos no incluidos (IVA o IGIC), para hasta 5 personas con todas las funciones. Para equipos más grandes, el precio sube por bloques.",
        },
        featureList: [
            "Fichaje desde móvil, tablet u ordenador",
            "Registro de jornada sellado con blockchain",
            "Historial de cambios de cada fichaje",
            "Gestión de turnos",
            "Control de vacaciones",
            "Informes para la Inspección de Trabajo",
            "Geolocalización",
        ],
    };

    const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: homeFaq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
    };

    return (
        <>
            <JsonLd data={softwareApplicationData} />
            <JsonLd data={faqData} />
        </>
    );
}

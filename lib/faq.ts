export type FaqItem = { question: string; answer: string };

export const homeFaq: FaqItem[] = [
    {
        question: "¿Qué es un software de control horario?",
        answer:
            "Es una aplicación con la que tu equipo registra la hora de entrada, salida y pausas desde el móvil, una tablet o el ordenador. La empresa tiene así el registro de jornada al día, calcula horas extra y vacaciones sin hojas de cálculo y puede entregar los informes que pide la Inspección de Trabajo.",
    },
    {
        question: "¿Es obligatorio el control horario en mi empresa?",
        answer:
            "Sí. Desde mayo de 2019 todas las empresas de España, sea cual sea su tamaño o sector, deben registrar cada día la hora de inicio y de fin de la jornada de cada trabajador y conservar esos registros durante cuatro años.",
    },
    {
        question: "¿Mis empleados pueden fichar desde el móvil?",
        answer:
            "Sí. Con Bregalia se puede fichar desde el móvil, una tablet o kiosco a la entrada o el ordenador del puesto. Para el empleado es solo un clic.",
    },
    {
        question: "¿Sirve para una empresa mediana, por ejemplo de 70 empleados?",
        answer:
            "Sí. Bregalia está pensada para pequeñas y medianas empresas: desde una cafetería con seis personas hasta una empresa de servicios con setenta. Todas tienen el mismo plan con todas las funciones.",
    },
    {
        question: "¿Cuánto cuesta Bregalia?",
        answer:
            "Hay un único plan con todo incluido. La cuota base es de 25 € al mes, impuestos no incluidos (IVA o IGIC), para hasta 5 personas, con todas las funciones. Si tu equipo es más grande, el precio sube por bloques y el coste por persona baja: de 5 € por persona en la cuota base hasta alrededor de 1 € en las plantillas más grandes. Pago mensual o anual y sin permanencia.",
    },
    {
        question: "¿Cómo protege Bregalia los fichajes?",
        answer:
            "Cada fichaje queda sellado con tecnología blockchain y los datos van cifrados. Nadie puede cambiar un fichaje por su cuenta, ni la empresa ni el trabajador: para corregir un fichaje, la empresa envía la solicitud y el trabajador la aprueba con su firma. Se guardan el original y el corregido.",
    },
    {
        question: "¿Sirve el registro de Bregalia como prueba en un juicio laboral?",
        answer:
            "Bregalia te da pruebas sólidas. Un fichaje solo se puede corregir de mutuo acuerdo: la empresa envía la solicitud de cambio y el trabajador la aprueba con su firma, que queda registrada. Se conservan el registro original y el corregido, ninguno se puede borrar, y la empresa, el trabajador, sus representantes y la Inspección pueden consultarlos. Además, los informes exportados son verificables. Si alguien discute sus horas, puedes enseñar qué se registró, qué se cambió y quién lo aceptó. El registro protege a las dos partes, y la valoración final de la prueba siempre corresponde al juez.",
    },
    {
        question: "¿Qué hago si la Inspección de Trabajo me pide el registro?",
        answer:
            "Tienes dos opciones. La primera: generas en segundos el informe de jornadas del periodo que te pidan, listo para entregar. Cada informe lleva un código único: con él, Bregalia compara el PDF con la copia que guardó al exportarlo y detecta si alguien ha cambiado algún dato. La segunda, solo si tú lo decides: dar al inspector acceso remoto a una zona de la app donde consulta los registros y fichajes en modo solo lectura, sin entrar en los ajustes ni en la configuración.",
    },
];

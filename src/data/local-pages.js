// Pages for a city we serve. They describe the service area only: do not add an
// address or an office until the business confirms one.
export const localPages = [
  {
    isLocal: true,
    path: "/desarrollo-de-software-en-medellin",
    title: "Desarrollo de software en Medellín",
    topic: "desarrollo de software en Medellín",
    meta: {
      title: "Desarrollo de software en Medellín | Sevar Digital",
      description:
        "Software a la medida, páginas web, automatización e inteligencia artificial para empresas de Medellín y el Valle de Aburrá. Diagnóstico gratuito.",
    },
    h1: "Desarrollo de software, páginas web y automatización en Medellín",
    intro:
      "Ayudamos a empresas de Medellín y el Valle de Aburrá a dejar atrás las hojas de cálculo sueltas, los sitios desactualizados y las tareas repetidas. Primero entendemos cómo trabajas y después te decimos qué conviene construir.",
    visual: "software",
    sections: ["applications", "problems", "extra", "benefits"],
    applications: {
      title: "Qué hacemos para empresas de Medellín",
      items: [
        { title: "Software a la medida", text: "CRM, inventarios, reservas y paneles de control hechos para tu operación." },
        { title: "Páginas web", text: "Sitios corporativos, catálogos, tiendas en línea y landing pages para tus campañas." },
        { title: "Automatización empresarial", text: "Documentos, reportes, avisos y datos que pasan de un programa a otro sin copiarlos." },
        { title: "Inteligencia artificial", text: "Agentes y asistentes que responden con la información que tú autorizas." },
        { title: "Hosting y mantenimiento", text: "Dominio, actualizaciones y copias de seguridad con un responsable a cargo." },
      ],
    },
    problems: {
      title: "¿Te suena alguna de estas situaciones?",
      layout: "grid",
      items: [
        { title: "La empresa creció y el Excel no", text: "Varias personas editan el mismo archivo y ya nadie sabe cuál es la versión correcta." },
        { title: "Te buscan y no te encuentran", text: "Tu negocio funciona por recomendación, pero en internet casi no aparece." },
        { title: "WhatsApp hace de todo", text: "Ventas, pedidos, soporte y reclamos llegan al mismo chat y algo se queda sin responder." },
        { title: "Pagas programas que no se hablan", text: "Alguien pasa a mano los datos de uno a otro al final del día." },
      ],
    },
    extra: {
      type: "layers",
      title: "Cómo empezamos",
      intro: "Sin compromiso y sin necesidad de que sepas de tecnología.",
      items: [
        { title: "Nos cuentas", text: "Nos escribes por WhatsApp o por el formulario y nos explicas qué quieres mejorar." },
        { title: "Diagnóstico", text: "Revisamos tu proceso contigo e identificamos por dónde conviene empezar." },
        { title: "Propuesta", text: "Recibes el alcance y la cotización, según lo que necesita tu empresa." },
        { title: "Desarrollo", text: "Construimos, probamos y ajustamos contigo antes de poner la solución en marcha." },
      ],
    },
    benefits: {
      title: "Qué te aporta",
      intro: "El alcance se define contigo, sea un negocio pequeño o una empresa con varias sedes.",
      items: [
        { title: "Todo con un mismo equipo", text: "Web, software, automatización e inteligencia artificial, sin coordinar varios proveedores." },
        { title: "Se adapta a tus programas", text: "Revisamos qué usas hoy y si se puede conectar antes de proponer algo nuevo." },
        { title: "Una etapa a la vez", text: "Se puede empezar por lo más urgente y ampliar después." },
        { title: "Hecho para tu caso", text: "Partimos de tu forma de trabajar y no de una plantilla." },
      ],
    },
    faqs: [
      {
        question: "¿Trabajan solo con empresas de Medellín?",
        answer:
          "No. Atendemos empresas de Medellín, de municipios cercanos como Envigado, Itagüí, Sabaneta, Bello y Rionegro, y del resto de Colombia.",
      },
      {
        question: "¿Cuánto cuesta desarrollar un software o una página web?",
        answer:
          "Depende de lo que tenga que hacer, de cuántas personas lo usen y de con qué programas deba conectarse. El diagnóstico es gratuito y con esa información preparamos la cotización.",
      },
      {
        question: "¿Qué necesito para empezar?",
        answer:
          "Solo contarnos qué te quita tiempo o qué quieres mejorar. Si tienes ejemplos, como un archivo o un formato que usas a diario, ayudan mucho.",
      },
      {
        question: "¿Trabajan con cualquier tipo de empresa?",
        answer:
          "Sí. En el sitio mostramos ejemplos para hoteles, restaurantes, inmobiliarias, clínicas, comercios y empresas de servicios, pero no son los únicos sectores.",
      },
    ],
    related: ["software-personalizado", "desarrollo-web", "automatizacion-empresarial"],
  },
];

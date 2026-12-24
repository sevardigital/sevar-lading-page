export default {
  path: "/integraciones-empresariales",
  title: "Integraciones entre sistemas",
  serviceId: "automatizacion-empresarial",
  meta: {
    title: "Integración de sistemas y API para empresas | Sevar Digital",
    description:
      "Conectamos tu tienda, tu CRM, tu inventario y tus hojas de cálculo para que los datos pasen solos de un programa a otro. Solicita un diagnóstico gratuito.",
  },
  h1: "Integración de sistemas para que tus programas por fin se hablen",
  intro:
    "Si alguien de tu equipo exporta de un programa para subirlo a otro, ahí hay una integración pendiente. La construimos y dejamos avisos por si algo falla.",
  visual: "automation",
  sections: ["problems", "applications", "extra", "benefits"],
  problems: {
    title: "Cómo se nota que falta una conexión",
    layout: "pairs",
    labels: ["Sin integración", "Con integración"],
    items: [
      { title: "Se vende en la tienda en línea un producto que ya no hay.", text: "El inventario se actualiza en los dos lados con cada venta." },
      { title: "Los datos del formulario se copian al CRM una vez por semana.", text: "El contacto entra al CRM en cuanto la persona envía el formulario." },
      { title: "El pago llegó, pero nadie avisó a quien despacha.", text: "Al confirmarse el pago, la orden pasa a despacho." },
      { title: "Dos informes del mismo mes dan cifras distintas.", text: "Todos salen de la misma información." },
    ],
  },
  applications: {
    title: "Qué se suele conectar",
    items: [
      { title: "Tienda en línea e inventario", text: "Existencias, precios y pedidos sincronizados." },
      { title: "Formularios y CRM", text: "Cada solicitud, registrada y asignada." },
      { title: "Pasarelas de pago", text: "Confirmaciones que actualizan el pedido o la reserva." },
      { title: "Hojas de cálculo", text: "Reportes que se llenan solos desde tus sistemas." },
      { title: "Facturación electrónica", text: "Envío de datos a tu proveedor autorizado, si ofrece conexión." },
    ],
  },
  extra: {
    type: "layers",
    title: "Tres formas de conectar dos programas",
    intro: "Elegimos la más sencilla que resuelva el problema.",
    items: [
      { title: "Conexión que ya existe", text: "Algunos programas se conectan entre sí desde su configuración. Si basta con eso, te lo decimos." },
      { title: "Flujo automatizado", text: "Una herramienta como n8n recibe el dato, lo transforma y lo entrega. Sirve para la mayoría de los casos." },
      { title: "Desarrollo propio", text: "Código a la medida cuando hay mucho volumen, reglas complejas o programas poco comunes." },
    ],
  },
  benefits: {
    title: "Qué te aporta",
    intro: "Se puede empezar por la conexión que más tiempo ahorra.",
    items: [
      { title: "Menos errores de digitación", text: "El dato se escribe una vez." },
      { title: "Información al día", text: "Sin esperar a que alguien haga el traslado." },
      { title: "Conservas tus programas", text: "Muchas veces no hace falta cambiarlos, solo conectarlos." },
      { title: "Fallos a la vista", text: "Si una conexión se cae, llega un aviso y se puede reintentar." },
    ],
  },
  faqs: [
    {
      question: "¿Cómo sé si mi programa se puede conectar?",
      answer:
        "Lo usual es que ofrezca una API o una opción para exportar datos. Dinos cuál usas y lo revisamos en su documentación oficial.",
    },
    {
      question: "¿Trabajan con n8n?",
      answer:
        "Sí. Lo usamos para automatizar procesos y conectar programas. Si otra herramienta encaja mejor en tu caso, lo hablamos.",
    },
    {
      question: "¿Qué pasa si uno de los programas cambia?",
      answer:
        "La conexión puede necesitar un ajuste. Por eso conviene acordar un mantenimiento y dejar avisos que detecten el fallo.",
    },
  ],
  related: ["automatizacion-empresarial", "software-personalizado", "automatizacion-ia"],
};

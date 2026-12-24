export default {
  title: "Software para restaurantes",
  meta: {
    title: "Software para restaurantes en Colombia | Sevar Digital",
    description:
      "Menú digital, pedidos, domicilios, reservas e inventario para restaurantes en Colombia. Empieza por lo que más tiempo le quita a tu equipo.",
  },
  h1: "Software para restaurantes: pedidos, reservas e inventario en orden",
  intro:
    "En la hora pico no hay tiempo para buscar un pedido entre chats ni para corregir un menú desactualizado. Construimos herramientas sencillas para que el salón, la cocina y los domicilios trabajen con la misma información.",
  visual: "software",
  sections: ["applications", "problems", "benefits", "extra"],
  applications: {
    title: "Por dónde se puede empezar",
    items: [
      { title: "Menú digital", text: "Platos, fotos y disponibilidad que tu equipo actualiza sin volver a imprimir." },
      { title: "Pedidos y domicilios", text: "Una página propia donde el cliente arma su pedido y tu equipo lo recibe completo." },
      { title: "Reservas", text: "Fecha, hora y número de personas en un solo calendario, con recordatorio para el cliente." },
      { title: "Inventario", text: "Entradas, salidas y avisos cuando un insumo está por acabarse." },
      { title: "Reportes de ventas", text: "Qué se vende, en qué horario y por qué canal, tomado de tus propios datos." },
    ],
  },
  problems: {
    title: "Lo que cambia en la operación",
    layout: "pairs",
    labels: ["Hoy", "Con un sistema"],
    items: [
      { title: "El pedido llega en varios mensajes y alguien lo copia a mano.", text: "El cliente lo arma completo y llega listo para preparar." },
      { title: "El menú en PDF muestra platos que ya no están.", text: "Un plato agotado se oculta en el momento." },
      { title: "Las reservas están en un cuaderno junto a la caja.", text: "Todo el equipo consulta el mismo calendario." },
      { title: "Te das cuenta de que falta un insumo en pleno servicio.", text: "Recibes un aviso cuando baja del mínimo que definiste." },
    ],
  },
  benefits: {
    title: "Qué te aporta",
    intro: "El alcance se define contigo, según tu tipo de servicio y el número de sedes.",
    items: [
      { title: "Menos errores al tomar pedidos", text: "La información llega escrita y completa." },
      { title: "Un canal propio", text: "Una alternativa a depender solo de las plataformas de domicilios." },
      { title: "Clientes que puedes volver a contactar", text: "Con su autorización, conservas los datos de quienes te compran." },
      { title: "Decisiones con datos", text: "Sabes qué se vende antes de cambiar la carta." },
    ],
  },
  extra: {
    type: "compare",
    title: "¿Herramienta existente o desarrollo propio?",
    intro: "No siempre hace falta construir algo desde cero. Te lo decimos si es tu caso.",
    columns: [
      {
        title: "Una herramienta existente alcanza, si...",
        items: ["Tienes una sola sede y un servicio estándar", "Solo necesitas mostrar el menú", "Tu sistema de caja ya incluye lo que buscas"],
      },
      {
        title: "Conviene algo a la medida, si...",
        items: ["Manejas varias sedes o formatos", "Quieres unir pedidos, reservas e inventario", "Las plataformas no se ajustan a tu forma de trabajar"],
        link: { serviceId: "software-personalizado", label: "Ver software personalizado" },
      },
    ],
  },
  faqs: [
    {
      question: "¿Puedo empezar solo con el menú digital?",
      answer: "Sí. Es un buen primer paso, y se puede preparar para agregar pedidos o reservas más adelante.",
    },
    {
      question: "¿Se conecta con mi sistema de caja o de facturación?",
      answer: "Depende de si ese sistema permite conexiones. Dinos cuál usas y lo revisamos antes de cotizar.",
    },
    {
      question: "¿Tengo que dejar las aplicaciones de domicilios?",
      answer: "No. Tu página de pedidos puede funcionar al mismo tiempo, como una opción directa para tus clientes.",
    },
  ],
  related: ["software-personalizado", "desarrollo-web", "automatizacion-empresarial"],
};

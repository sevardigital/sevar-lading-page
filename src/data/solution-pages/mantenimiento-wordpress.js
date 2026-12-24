export default {
  path: "/mantenimiento-wordpress",
  title: "Mantenimiento WordPress",
  serviceId: "hosting-mantenimiento",
  meta: {
    title: "Mantenimiento WordPress para empresas | Sevar Digital",
    description:
      "Actualizaciones, copias de seguridad, corrección de errores y mejoras para tu sitio en WordPress, aunque lo haya hecho otra persona. Solicita una revisión.",
  },
  h1: "Mantenimiento WordPress para que tu página no te dé sorpresas",
  intro:
    "Actualizamos, respaldamos y corregimos tu sitio en WordPress o WooCommerce. También si lo hizo otro proveedor y ya no te responde.",
  visual: "hosting",
  sections: ["problems", "extra", "applications", "benefits"],
  problems: {
    title: "¿Te pasa algo de esto?",
    layout: "grid",
    items: [
      { title: "Tienes actualizaciones pendientes", text: "Y te da miedo pulsar el botón por si la página se daña." },
      { title: "La página abre lento", text: "Con cada complemento nuevo tarda un poco más." },
      { title: "Aparecen textos o enlaces raros", text: "Puede ser una intrusión. Cuanto antes se revise, mejor." },
      { title: "El formulario dejó de llegar", text: "Y te enteraste semanas después, cuando un cliente te lo contó." },
    ],
  },
  extra: {
    type: "checklist",
    title: "Qué se revisa en un mantenimiento",
    intro: "La frecuencia y el alcance se acuerdan contigo, según el uso que tenga el sitio.",
    items: [
      "Copia de seguridad antes de tocar nada",
      "Actualización de WordPress, el tema y los complementos",
      "Complementos abandonados o que ya no se usan",
      "Usuarios con acceso y permisos que sobran",
      "Formularios, botones y pagos funcionando",
      "Velocidad en celular y enlaces rotos",
    ],
  },
  applications: {
    title: "También podemos ayudarte con",
    items: [
      { title: "Recuperación", text: "Páginas caídas, con errores o con contenido que no pusiste." },
      { title: "Cambios de contenido", text: "Textos, fotos, productos y páginas nuevas." },
      { title: "Traslado de hosting", text: "Mover el sitio y el dominio a cuentas que estén a nombre de tu empresa." },
      { title: "Tiendas WooCommerce", text: "Pedidos, medios de pago y envíos." },
    ],
  },
  benefits: {
    title: "Qué te aporta",
    intro: "Y si tu sitio ya no da para más, te lo decimos antes de seguir invirtiendo en él.",
    items: [
      { title: "Alguien responde", text: "Sabes a quién escribir cuando algo falla." },
      { title: "Menos riesgos", text: "Muchas intrusiones aprovechan versiones sin actualizar." },
      { title: "Copias que sirven", text: "Una forma clara de volver atrás si algo sale mal." },
      { title: "Accesos a tu nombre", text: "El dominio, el hosting y las claves quedan en manos de tu empresa." },
    ],
  },
  faqs: [
    {
      question: "¿Reciben páginas hechas por otra persona?",
      answer:
        "Sí, después de una revisión. Necesitamos acceso al panel de WordPress y al hosting para saber en qué estado está.",
    },
    {
      question: "No tengo las claves de mi página. ¿Qué hago?",
      answer:
        "Suele poder recuperarse si el dominio o el hosting están a tu nombre. Cuéntanos qué tienes y vemos el camino.",
    },
    {
      question: "¿Es mejor seguir en WordPress o cambiar?",
      answer:
        "Si publicas contenido con frecuencia y el sitio funciona bien, normalmente conviene quedarse. Cambiar tiene sentido si necesitas funciones muy propias o el mantenimiento cuesta más que rehacerlo.",
    },
  ],
  related: ["hosting-mantenimiento", "desarrollo-web", "landing-pages"],
};

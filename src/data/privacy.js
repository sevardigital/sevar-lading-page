import { site } from "../config/site";

// Must describe what the site really does. Review it before adding analytics or
// cookies. The form section depends on the variable that connects the CRM.
const storesRequests = Boolean(import.meta.env.VITE_LEADS_ENDPOINT);

export const privacy = {
  path: "/privacidad",
  // Saved with every request as proof of the text that was accepted. Change it with the text.
  version: "2026-12-24",
  title: "Política de tratamiento de datos personales",
  meta: {
    title: "Política de tratamiento de datos | Sevar Digital",
    description:
      "Qué datos personales recibe Sevar Digital, para qué los usa y cómo puedes consultarlos, corregirlos o pedir que se eliminen.",
  },
  intro:
    "Aquí explicamos qué datos recibimos cuando nos contactas, para qué los usamos y cómo puedes ejercer tus derechos, de acuerdo con la Ley 1581 de 2012 de Colombia.",
  sections: [
    {
      title: "Quién es responsable de tus datos",
      paragraphs: [`${site.name}, Colombia. Puedes escribirnos a ${site.email} o al ${site.whatsapp.display}.`],
    },
    {
      title: "Qué datos recibimos",
      items: [
        "Los que escribes en el formulario: nombre, correo, teléfono, mensaje y, si quieres, empresa y servicio de interés.",
        "Los que nos compartes al escribirnos por WhatsApp o por correo.",
        "Datos técnicos de la visita, como la dirección IP y la página consultada, que el servidor puede registrar por seguridad y funcionamiento.",
      ],
    },
    {
      title: "Cómo funciona el formulario",
      paragraphs: storesRequests
        ? [
            "Al enviarlo, tu solicitud se guarda en nuestro sistema de clientes, en un servidor que administramos nosotros. Guardamos también la página desde la que escribiste, la fecha, la versión de esta política que aceptaste y, si llegaste por un anuncio, el nombre de la campaña.",
            "Después puedes continuar por WhatsApp si quieres. Es opcional.",
          ]
        : [
            "El formulario prepara un mensaje y abre WhatsApp. Este sitio no guarda lo que escribes: lo recibimos solo si envías el mensaje desde WhatsApp.",
          ],
    },
    {
      title: "Para qué los usamos",
      items: [
        "Responder tu consulta, por teléfono o por correo, y preparar una propuesta o cotización.",
        "Hacer seguimiento a la solicitud que nos hiciste.",
        "Cumplir obligaciones legales y contractuales, si llegas a ser cliente.",
      ],
    },
    {
      title: "Con quién se comparten",
      paragraphs: [
        "No vendemos tus datos. Usamos servicios de terceros para comunicarnos, como WhatsApp y Gmail, que pueden procesar la información fuera de Colombia según sus propias políticas.",
      ],
    },
    {
      title: "Cookies",
      paragraphs: ["Este sitio no usa cookies de publicidad ni de seguimiento."],
    },
    {
      title: "Cuánto tiempo los conservamos",
      paragraphs: [
        "El necesario para atender tu solicitud y cumplir las obligaciones legales que correspondan. Puedes pedir antes que los eliminemos, salvo que la ley nos obligue a conservarlos.",
      ],
    },
    {
      title: "Tus derechos",
      items: [
        "Conocer, actualizar y corregir tus datos.",
        "Pedir prueba de la autorización que nos diste.",
        "Saber qué uso les hemos dado.",
        "Revocar la autorización o pedir que los eliminemos, cuando no exista un deber legal o contractual de conservarlos.",
        "Presentar quejas ante la Superintendencia de Industria y Comercio.",
      ],
    },
    {
      title: "Cómo ejercerlos",
      paragraphs: [
        `Escríbenos a ${site.email} con tu nombre, un medio de contacto y lo que solicitas. Respondemos las consultas en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles. Si necesitamos más tiempo, te avisaremos dentro de los plazos que permite la ley.`,
      ],
    },
  ],
};

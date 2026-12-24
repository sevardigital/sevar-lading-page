import academy from "../assets/projects/academy.webp";
import restaurant from "../assets/projects/restaurant.webp";
import nexus from "../assets/projects/nexus.webp";
import adminPanel from "../assets/projects/admin-panel.webp";

// status: "published" is shown on the site. "planned" is roadmap only and must
// never be rendered as finished work. To publish a demo, add its image, set
// demoUrl if it is interactive, and change the status.
const projects = [
  {
    id: "academy",
    title: "Plataforma para academia de baile",
    category: "Plataforma web",
    image: academy,
    alt: "Pantalla de inicio de sesión de una plataforma web para academia de baile",
    demoUrl: null,
    status: "published",
  },
  {
    id: "restaurant",
    title: "Sitio web para restaurante",
    category: "Desarrollo web",
    image: restaurant,
    alt: "Página de inicio de un sitio web para restaurante con botones para reservar mesa y ver el menú",
    demoUrl: null,
    status: "published",
  },
  {
    id: "saas",
    title: "Landing page para producto SaaS",
    category: "Landing page",
    image: nexus,
    alt: "Landing page de un producto SaaS de inteligencia artificial con botón de prueba gratis",
    demoUrl: null,
    status: "published",
  },
  {
    id: "admin-panel",
    title: "Panel administrativo",
    category: "Software de gestión",
    image: adminPanel,
    alt: "Panel administrativo con indicadores de la semana y calendario de clases",
    demoUrl: null,
    status: "published",
  },
  ...[
    ["hotel-platform", "Plataforma hotelera", "Software de gestión"],
    ["restaurant-management", "Sistema de gestión de restaurantes", "Software de gestión"],
    ["real-estate-platform", "Plataforma inmobiliaria", "Plataforma web"],
    ["ai-sales-agent", "Agente comercial con IA", "Inteligencia artificial"],
    ["process-automation", "Automatización de procesos empresariales", "Automatización"],
    ["business-dashboard", "Dashboard de gestión empresarial", "Software de gestión"],
  ].map(([id, title, category]) => ({
    id,
    title,
    category,
    image: null,
    demoUrl: null,
    status: "planned",
  })),
];

export const publishedProjects = projects.filter((project) => project.status === "published");

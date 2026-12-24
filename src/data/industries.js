import { BriefcaseBusiness, Building2, Hotel, Stethoscope, Store, UtensilsCrossed } from "lucide-react";

// The text of each industry page is in src/data/industry-pages/
export const industries = [
  {
    icon: Hotel,
    id: "hoteles",
    path: "/software-para-hoteles",
    name: "Hoteles",
    solutions: "Reservas, gestión hotelera, recorridos virtuales y asistentes inteligentes.",
  },
  {
    icon: UtensilsCrossed,
    id: "restaurantes",
    path: "/software-para-restaurantes",
    name: "Restaurantes",
    solutions: "Menús digitales, pedidos, domicilios y reservas.",
  },
  {
    icon: Building2,
    id: "inmobiliarias",
    path: "/software-para-inmobiliarias",
    name: "Inmobiliarias",
    solutions: "Gestión de propiedades, seguimiento comercial y automatización.",
  },
  {
    icon: Stethoscope,
    id: "clinicas",
    path: "/software-para-clinicas",
    name: "Clínicas",
    solutions: "Agendamiento de citas y optimización administrativa.",
  },
  {
    icon: Store,
    id: "comercios",
    path: "/software-para-comercios",
    name: "Comercios",
    solutions: "Inventarios, comercio electrónico y atención al cliente.",
  },
  {
    icon: BriefcaseBusiness,
    id: "empresas-de-servicios",
    path: "/software-para-empresas-de-servicios",
    name: "Empresas de servicios",
    solutions: "CRM, automatización documental y gestión de procesos.",
  },
];

import { industries } from "../industries";
import hoteles from "./hoteles";
import restaurantes from "./restaurantes";
import inmobiliarias from "./inmobiliarias";
import clinicas from "./clinicas";
import comercios from "./comercios";
import empresasDeServicios from "./empresas-de-servicios";

const contentById = {
  hoteles,
  restaurantes,
  inmobiliarias,
  clinicas,
  comercios,
  "empresas-de-servicios": empresasDeServicios,
};

// Same shape as the service pages, so both use the same components
export const industryPages = industries.map((industry) => ({
  ...industry,
  ...contentById[industry.id],
  isIndustry: true,
}));

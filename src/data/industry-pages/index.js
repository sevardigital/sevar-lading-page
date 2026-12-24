import { industries } from "../industries";
import hoteles from "./hoteles";
import restaurantes from "./restaurantes";
import inmobiliarias from "./inmobiliarias";

const contentById = { hoteles, restaurantes, inmobiliarias };

// Same shape as the service pages, so both use the same components
export const industryPages = industries
  .filter((industry) => industry.path)
  .map((industry) => ({ ...industry, ...contentById[industry.id], isIndustry: true }));

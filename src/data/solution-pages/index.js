import automatizacionDeWhatsapp from "./automatizacion-de-whatsapp";
import desarrolloDeCrm from "./desarrollo-de-crm";
import sistemasDeReservas from "./sistemas-de-reservas";
import integracionesEmpresariales from "./integraciones-empresariales";
import automatizacionDeDocumentos from "./automatizacion-de-documentos";
import mantenimientoWordpress from "./mantenimiento-wordpress";

// One page per specific need. Each one belongs to a service (serviceId), which
// is the option preselected in the contact form.
export const solutionPages = [
  automatizacionDeWhatsapp,
  desarrolloDeCrm,
  sistemasDeReservas,
  integracionesEmpresariales,
  automatizacionDeDocumentos,
  mantenimientoWordpress,
].map((page) => ({ ...page, isSolution: true }));

export const solutionLinks = solutionPages.map(({ path, title }) => ({ path, title }));

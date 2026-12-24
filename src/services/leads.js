import { buildWhatsappUrl } from "../config/site";
import { privacy } from "../data/privacy";
import { services } from "../data/services";

// Public URL of the CRM. It ships to the browser, so it must never contain credentials.
const endpoint = import.meta.env.VITE_LEADS_ENDPOINT;

export const hasLeadsEndpoint = Boolean(endpoint);

const CAMPAIGN_KEY = "sevar-campaign";
const campaignParams = {
  utm_source: "origen",
  utm_medium: "medio",
  utm_campaign: "campana",
  utm_term: "termino",
  utm_content: "contenido",
};

// Keeps the campaign of the first page until the tab closes, so a form sent
// from another page still says where the visit came from.
export function rememberCampaign() {
  if (!hasLeadsEndpoint) return;
  const query = new URLSearchParams(window.location.search);
  const campaign = {};
  for (const [param, key] of Object.entries(campaignParams)) {
    const value = query.get(param)?.trim().slice(0, 100);
    if (value) campaign[key] = value;
  }
  if (!Object.keys(campaign).length) return;
  try {
    sessionStorage.setItem(CAMPAIGN_KEY, JSON.stringify(campaign));
  } catch {
    // Storage blocked: the lead is sent without its campaign
  }
}

function readCampaign() {
  try {
    return JSON.parse(sessionStorage.getItem(CAMPAIGN_KEY)) ?? {};
  } catch {
    return {};
  }
}

export function buildLeadMessage({ name, company, email, phone, service, message }) {
  return [
    `Hola, soy ${name}${company ? ` de ${company}` : ""}. Vengo de la página web.`,
    service && `Servicio de interés: ${service}`,
    `Mi proyecto: ${message}`,
    `Correo: ${email}`,
    phone && `Teléfono: ${phone}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export const trimLead = (values) =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));

// Shape expected by the CRM: POST /api/publico/solicitud
function buildRequest({ name, company, email, phone, service, message }, { id, trap }) {
  const code = services.find(({ title }) => title === service)?.code;
  return {
    clave: id,
    nombre: name,
    correo: email,
    telefono: phone || null,
    empresa: company || null,
    servicio: code ?? null,
    // The CRM has no code for "other project", so the choice goes in the text
    mensaje: service && !code ? `[${service}] ${message}` : message,
    politica: privacy.version,
    pagina: window.location.pathname.replace(/\/+$/, "") || "/",
    campana: readCampaign(),
    sitio: trap,
  };
}

// With an endpoint the request is stored first and WhatsApp is optional. Without
// one, WhatsApp opens with the message prefilled and the visitor sends it.
// `id` stays the same when the visitor retries, so the CRM stores it once.
export async function submitLead(lead, options) {
  const whatsappUrl = buildWhatsappUrl(buildLeadMessage(lead));

  if (!endpoint) {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    return { channel: "whatsapp", whatsappUrl };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Sevar": "1" },
    body: JSON.stringify(buildRequest(lead, options)),
    credentials: "omit",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Lead endpoint responded ${response.status}`);
  return { channel: "endpoint", whatsappUrl };
}

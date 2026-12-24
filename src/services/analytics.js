// Google Analytics 4, loaded only after the visitor accepts. Without
// VITE_GA4_ID nothing here runs and the consent banner never appears.
const measurementId = import.meta.env.VITE_GA4_ID;
const STORAGE_KEY = "sevar-analytics-consent";

export const hasAnalytics = /^G-[A-Z0-9]{4,15}$/.test(measurementId ?? "");

// Only these events and parameters can be sent: never text written by a person.
const allowed = {
  whatsapp_click: ["placement"],
  email_click: ["placement"],
  phone_click: ["placement"],
  quote_click: ["placement"],
  form_start: [],
  form_whatsapp_open: ["service"],
  generate_lead: ["service"],
  calculator_use: [],
};

let loaded = false;

function gtag() {
  // gtag.js reads the arguments object, not an array
  window.dataLayer.push(arguments);
}

function load() {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

export function getConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return "denied"; // storage blocked: treat it as a no
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // The choice only lasts for this page
  }
  if (value === "granted") return load();
  // Withdrawing: delete the cookies and stop by reloading without the script
  for (const cookie of document.cookie.split("; ")) {
    const [name] = cookie.split("=");
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname}`])
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
  if (loaded) location.reload();
}

export function track(event, params = {}) {
  if (!loaded || !allowed[event]) return;
  gtag("event", event, Object.fromEntries(allowed[event].filter((key) => params[key]).map((key) => [key, params[key]])));
}

// One listener covers every contact link on the page.
export function startAnalytics() {
  if (!hasAnalytics) return;
  if (getConsent() === "granted") load();
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const placement = link.closest("nav, footer, section[id], section, header")?.id || link.closest("nav, footer, section")?.tagName.toLowerCase();
    if (link.href.startsWith("https://wa.me/")) track("whatsapp_click", { placement });
    else if (link.protocol === "mailto:") track("email_click", { placement });
    else if (link.protocol === "tel:") track("phone_click", { placement });
    else if (link.hash === "#contacto") track("quote_click", { placement });
  });
}

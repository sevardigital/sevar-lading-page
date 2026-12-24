import { useEffect, useState } from "react";
import { privacy } from "../data/privacy";
import { getConsent, hasAnalytics, setConsent } from "../services/analytics";

const buttonClass = "inline-flex items-center justify-center min-h-11 flex-1 sm:flex-none px-5 rounded-lg border border-white/30 text-white font-medium hover:bg-white/10 transition-colors duration-300";

// Both answers look the same on purpose: accepting must not be easier than refusing.
export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  // After mounting, so the prerendered HTML matches the first render
  useEffect(() => {
    if (!hasAnalytics) return;
    const update = () => setVisible(getConsent() === null);
    const open = () => setVisible(true);
    update();
    window.addEventListener("sevar:consent", open);
    return () => window.removeEventListener("sevar:consent", open);
  }, []);

  if (!visible) return null;
  const answer = (value) => {
    setConsent(value);
    setVisible(false);
  };

  return (
    <section
      aria-label="Cookies de medición"
      className="fixed inset-x-3 bottom-3 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-md z-50 rounded-2xl border border-white/20 bg-brand-surface p-5 shadow-2xl shadow-black/60"
    >
      <p className="text-sm text-gray-200 leading-relaxed mb-4">
        ¿Nos dejas usar cookies de Google Analytics para saber qué páginas sirven y cuáles no? No son necesarias para usar el sitio.{" "}
        <a href={`${privacy.path}#cookies`} className="text-brand-secondary underline">Más información</a>
      </p>
      <div className="flex gap-3">
        <button type="button" className={buttonClass} onClick={() => answer("denied")}>No, gracias</button>
        <button type="button" className={buttonClass} onClick={() => answer("granted")}>Aceptar</button>
      </div>
    </section>
  );
}

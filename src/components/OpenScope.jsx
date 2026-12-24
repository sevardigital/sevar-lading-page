import { ArrowRight, Plus } from "lucide-react";
import { otherProject } from "../data/services";

const examples = [
  "Cobros y facturación",
  "Reportes automáticos",
  "Aprobaciones internas",
  "Gestión de personal",
  "Atención por WhatsApp",
  "Conexión entre programas",
  "Control de inventario",
  "Aplicaciones a la medida",
];

// Makes clear that the services and examples on the page are not the limit
export default function OpenScope({ onRequestQuote, headingLevel: Heading = "h2" }) {
  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center rounded-2xl border border-purple-500/40 bg-brand-primary/10 p-6 md:p-10">
      <div>
        <Heading className="text-2xl md:text-3xl font-bold text-brand-light leading-tight text-balance mb-4">
          ¿Necesitas otra cosa? También la hacemos
        </Heading>
        <p className="text-gray-300 md:text-lg leading-relaxed mb-6">
          Lo que ves aquí son ejemplos, no el límite. Desarrollamos cualquier
          automatización empresarial, integración o sistema que necesite tu negocio.
        </p>
        <a
          href="#contacto"
          onClick={() => onRequestQuote(otherProject)}
          className="inline-flex items-center justify-center gap-2 min-h-[3.25rem] w-full sm:w-auto px-6 rounded-xl bg-brand-primary hover:bg-purple-700 text-white font-semibold transition-colors duration-300"
        >
          Cuéntanos qué necesitas
          <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </a>
      </div>
      <ul className="grid min-[420px]:grid-cols-2 gap-x-6 gap-y-3">
        {examples.map((example) => (
          <li key={example} className="flex gap-3 text-gray-200 leading-snug">
            <Plus className="w-4 h-4 mt-0.5 shrink-0 text-brand-secondary" aria-hidden="true" />
            {example}
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "../layout/Navbar";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import { calculateSavings, savingsCalculator } from "../data/savings-calculator";
import { solutionLinks } from "../data/solution-pages";
import { getServiceById } from "../data/service-pages";
import { track } from "../services/analytics";

const fields = [
  { name: "people", label: "Personas que hacen la tarea", min: 1, max: 500, step: 1 },
  { name: "hoursPerWeek", label: "Horas a la semana que dedica cada una", min: 0.5, max: 60, step: 0.5 },
  { name: "hourlyCost", label: "Costo de una hora de trabajo, en pesos", min: 1000, max: 1000000, step: 500, help: "Salario más prestaciones del mes, dividido entre las horas trabajadas." },
  { name: "automatable", label: "Parte de la tarea que se podría automatizar, en %", min: 5, max: 100, step: 5, help: "Si no lo sabes, deja 50. En el diagnóstico lo vemos con tu caso real." },
];
const example = { people: "2", hoursPerWeek: "6", hourlyCost: "12000", automatable: "50" };

const number = (value) => Math.round(value).toString().replace(/\B(?=(\d{3})+$)/g, ".");
const pesos = (value) => `$${number(value)}`;

function parse(values) {
  const parsed = {};
  for (const { name, min, max } of fields) {
    const value = Number(values[name]);
    if (values[name].trim() === "" || !(value >= min && value <= max)) return null;
    parsed[name] = value;
  }
  return parsed;
}

export default function SavingsCalculatorPage() {
  const [values, setValues] = useState(example);
  const [service, setService] = useState(getServiceById("automatizacion-empresarial").title);
  const tracked = useRef(false);
  const input = parse(values);
  const result = input && calculateSavings(input);

  const handleChange = ({ target: { name, value } }) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (!tracked.current) {
      tracked.current = true;
      track("calculator_use");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <Navbar isHome={false} />
      <main className="bg-brand-bg">
        <section className="pt-28 md:pt-36 pb-16 md:pb-24">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-10 md:mb-14">
              <h1 className="text-[clamp(2rem,9vw,2.5rem)] md:text-5xl font-bold tracking-tight leading-[1.12] text-brand-light text-balance mb-6">
                {savingsCalculator.h1}
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">{savingsCalculator.intro}</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
              <form onSubmit={(event) => event.preventDefault()} className="rounded-2xl bg-brand-surface border border-white/10 p-5 sm:p-6 md:p-8 space-y-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-brand-light">Los datos de la tarea</h2>
                {fields.map(({ name, label, help, ...limits }) => (
                  <div key={name}>
                    <label htmlFor={`calc-${name}`} className="block text-sm font-medium text-gray-200 mb-2">{label}</label>
                    <input
                      id={`calc-${name}`}
                      name={name}
                      type="number"
                      inputMode="decimal"
                      value={values[name]}
                      onChange={handleChange}
                      aria-describedby={help ? `calc-${name}-help` : undefined}
                      className="w-full rounded-lg bg-brand-bg border border-white/20 px-4 py-3 text-brand-light focus:border-brand-secondary transition-colors duration-300"
                      {...limits}
                    />
                    {help && <p id={`calc-${name}-help`} className="mt-2 text-sm text-gray-400">{help}</p>}
                  </div>
                ))}
              </form>

              <div className="rounded-2xl border border-purple-500/40 bg-brand-primary/10 p-5 sm:p-6 md:p-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-brand-light mb-6">Lo que podrías recuperar</h2>
                <div role="status">
                  {result ? (
                    <>
                      <p className="text-4xl md:text-5xl font-bold text-brand-light [overflow-wrap:anywhere]">{pesos(result.yearlySavings)}</p>
                      <p className="text-gray-300 mt-2 mb-8">al año, en pesos</p>
                      <dl className="border-y border-white/10 divide-y divide-white/10">
                        {[
                          ["Lo que cuesta hoy la tarea", `${pesos(result.monthlyCost)} al mes`],
                          ["Tiempo que ocupa hoy", `${number(result.monthlyHours)} horas al mes`],
                          ["Tiempo que podrías recuperar", `${number(result.savedHours)} horas al mes`],
                          ["Valor de ese tiempo", `${pesos(result.monthlySavings)} al mes`],
                        ].map(([term, value]) => (
                          <div key={term} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
                            <dt className="text-gray-300">{term}</dt>
                            <dd className="font-semibold text-brand-light">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </>
                  ) : (
                    <p className="text-gray-300">Revisa los datos: todos los campos necesitan un número dentro de un rango razonable.</p>
                  )}
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mt-6">
                  Es una estimación con los datos que escribiste y meses de 4,33 semanas. No incluye lo que cuesta automatizar la tarea ni promete un resultado.
                </p>
                <a
                  href="#contacto"
                  className="mt-6 inline-flex items-center justify-center gap-2 min-h-[3.25rem] w-full sm:w-auto px-6 rounded-xl bg-brand-primary hover:bg-purple-700 text-white font-semibold transition-colors duration-300"
                >
                  Revisar mi caso gratis
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-brand-surface">
          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-light leading-tight text-balance mb-4">Cuándo vale la pena automatizar</h2>
              <p className="text-gray-300 md:text-lg leading-relaxed mb-4">
                Suele valer la pena cuando la tarea se repite cada semana, sigue siempre los mismos pasos y un error cuesta dinero o clientes.
              </p>
              <p className="text-gray-300 md:text-lg leading-relaxed">
                Si ocurre pocas veces al año o cada caso es distinto, lo más barato puede ser dejarla como está. También te lo decimos en el diagnóstico.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-brand-light mb-3">Por dónde se suele empezar</h2>
              <ul className="border-y border-white/10 divide-y divide-white/10">
                {solutionLinks.filter(({ path }) => path !== "/mantenimiento-wordpress").map(({ path, title }) => (
                  <li key={path}>
                    <a href={path} className="group flex items-center justify-between gap-4 min-h-14 text-gray-200 hover:text-brand-secondary transition-colors duration-300">
                      {title}
                      <ArrowRight className="w-4 h-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CTASection
          service={service}
          onServiceChange={setService}
          whatsappMessage="Hola, usé la calculadora de ahorro de tu página web y quiero revisar mi caso."
        />
      </main>
      <Footer isHome={false} />
    </MotionConfig>
  );
}

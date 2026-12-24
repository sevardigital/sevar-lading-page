// The visitor supplies every figure. The page never states a price or promises a result.
export const savingsCalculator = {
  path: "/calculadora-de-ahorro",
  title: "Calculadora de ahorro",
  meta: {
    title: "Calculadora de ahorro por automatización | Sevar Digital",
    description:
      "Calcula cuántas horas y cuánto dinero le cuesta a tu empresa una tarea repetitiva, y cuánto podrías recuperar al automatizarla. Gratis y sin registro.",
  },
  h1: "¿Cuánto te cuesta esa tarea que se repite todos los días?",
  intro:
    "Pon los datos de una sola tarea: copiar pedidos, armar cotizaciones, responder lo mismo. El resultado aparece al instante y no tienes que dejar tus datos.",
};

const WEEKS_PER_MONTH = 52 / 12;

export function calculateSavings({ people, hoursPerWeek, hourlyCost, automatable }) {
  const monthlyHours = people * hoursPerWeek * WEEKS_PER_MONTH;
  const savedHours = monthlyHours * (automatable / 100);
  return {
    monthlyHours,
    monthlyCost: monthlyHours * hourlyCost,
    savedHours,
    monthlySavings: savedHours * hourlyCost,
    yearlySavings: savedHours * hourlyCost * 12,
  };
}

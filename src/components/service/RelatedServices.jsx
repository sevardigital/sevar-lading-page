import { ArrowRight } from "lucide-react";
import { industries } from "../../data/industries";
import { getServiceById } from "../../data/service-pages";
import { solutionLinks } from "../../data/solution-pages";

function LinkList({ title, links }) {
  return (
    <>
      <h3 className="text-lg font-semibold text-brand-light mt-10 mb-2">{title}</h3>
      <ul className="flex flex-wrap gap-x-6">
        {links.map(({ path, title: label }) => (
          <li key={path}>
            <a
              href={path}
              className="inline-flex items-center min-h-11 text-gray-300 hover:text-brand-secondary underline decoration-white/30 underline-offset-4 transition-colors duration-300"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

const industryLinks = industries.map(({ path, name }) => ({ path, title: `Software para ${name.toLowerCase()}` }));

export default function RelatedServices({ ids, currentPath }) {
  const others = ({ path }) => path !== currentPath;

  return (
    <section className="pt-4 pb-16 md:pb-24">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-light mt-12 mb-6">También te puede servir</h2>
        <ul className="grid md:grid-cols-3 gap-3 md:gap-5">
          {ids.map((id) => {
            const service = getServiceById(id);
            return (
              <li key={id}>
                <a
                  href={service.path}
                  className="group flex items-center gap-4 h-full min-h-16 rounded-xl border border-white/10 hover:border-purple-500/50 bg-brand-surface px-5 py-4 transition-colors duration-300"
                >
                  <service.icon className="w-6 h-6 shrink-0 text-brand-secondary" aria-hidden="true" />
                  <span className="flex-1 font-medium text-brand-light">{service.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-brand-secondary transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <LinkList title="Soluciones específicas" links={solutionLinks.filter(others)} />
        <LinkList title="Soluciones por sector" links={industryLinks.filter(others)} />
      </div>
    </section>
  );
}

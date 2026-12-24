import Navbar from "../layout/Navbar";
import Footer from "../components/Footer";
import { privacy } from "../data/privacy";
export default function PrivacyPage() {
  return (
    <>
      <Navbar isHome={false} hasContactForm={false} />
      <main className="bg-brand-bg px-6 pt-32 pb-20 md:pt-40 md:pb-28">
        <article className="mx-auto max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold text-brand-light leading-tight text-balance mb-6">
            {privacy.title}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">{privacy.intro}</p>
          {privacy.sections.map((section) => (
            <section key={section.title} id={section.id} className="mt-10 md:mt-12 scroll-mt-28">
              <h2 className="text-xl md:text-2xl font-semibold text-brand-light mb-3">{section.title}</h2>
              {section.paragraphs?.map((text) => (
                <p key={text} className="text-gray-300 leading-relaxed [overflow-wrap:anywhere] [&+p]:mt-3">{text}</p>
              ))}
              {section.hasConsentButton && (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("sevar:consent"))}
                  className="mt-4 inline-flex items-center min-h-11 px-5 rounded-lg border border-white/30 text-white font-medium hover:bg-white/10 transition-colors duration-300"
                >
                  Cambiar mi respuesta
                </button>
              )}
              {section.items && (
                <ul className="list-disc pl-5 space-y-2 text-gray-300 leading-relaxed marker:text-brand-secondary">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer isHome={false} hasContactForm={false} />
    </>
  );
}

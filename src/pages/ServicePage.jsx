import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "../layout/Navbar";
import ServiceHero from "../components/service/ServiceHero";
import ServiceSection from "../components/service/ServiceSection";
import ServiceFaqs from "../components/service/ServiceFaqs";
import RelatedServices from "../components/service/RelatedServices";
import OpenScope from "../components/OpenScope";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import { getServiceById } from "../data/service-pages";

function getFormOption({ isIndustry, serviceId, title }) {
  if (isIndustry) return "";
  return serviceId ? getServiceById(serviceId).title : title;
}

// Also renders the industry pages, which have no matching option in the form,
// and the solution pages, which use the option of the service they belong to
export default function ServicePage({ service }) {
  const [selectedService, setSelectedService] = useState(getFormOption(service));
  const topic = service.isIndustry ? service.title.toLowerCase() : `el servicio: ${service.title}`;

  return (
    <MotionConfig reducedMotion="user">
      <Navbar isHome={false} />
      <main className="bg-brand-bg">
        <ServiceHero service={service} />
        {/* Each service sets its own order, so the pages do not read alike */}
        {service.sections.map((name, index) => (
          <ServiceSection key={name} name={name} content={service[name]} raised={index % 2 === 1} />
        ))}
        <section className={`py-16 md:py-24 ${service.sections.length % 2 === 1 ? "bg-brand-surface" : ""}`}>
          <div className="container mx-auto px-6">
            <OpenScope onRequestQuote={setSelectedService} />
          </div>
        </section>
        <ServiceFaqs faqs={service.faqs} raised={service.sections.length % 2 === 0} />
        <RelatedServices ids={service.related} currentPath={service.path} />
        <CTASection
          service={selectedService}
          onServiceChange={setSelectedService}
          whatsappMessage={`Hola, vengo de tu página web y quiero información sobre ${topic}.`}
        />
      </main>
      <Footer isHome={false} />
    </MotionConfig>
  );
}

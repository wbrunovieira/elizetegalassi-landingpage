import { About } from "@/components/about";
import { Areas } from "@/components/areas";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { faqs } from "@/lib/faqs";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Steps } from "@/components/steps";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": `${site.url}/#legalservice`,
      name: "Elizete Galassi, Advocacia Criminal",
      description: site.description,
      url: site.url,
      image: `${site.url}/elizete-retrato.jpg`,
      telephone: site.phoneE164,
      sameAs: [site.instagram.href],
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        postalCode: site.address.zip,
        addressCountry: "BR",
      },
      areaServed: { "@type": "City", name: "Ituverava" },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      hasMap: site.mapsHref,
      knowsAbout: [
        "Direito Penal",
        "Defesa criminal",
        "Prisão em flagrante",
        "Audiência de custódia",
        "Tribunal do Júri",
        "Habeas corpus",
        "Execução penal",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main>
        <Hero />
        <Areas />
        <Steps />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

/** Dados reais, conferidos na ficha do Google e no Instagram (28/11/2026). */
export const site = {
  name: "Elizete Galassi",
  title: "Elizete Galassi | Advocacia Criminal em Ituverava-SP | Atendimento 24h",
  description:
    "Advocacia criminal em Ituverava e região. Defesa em prisão em flagrante e audiência de custódia, inquérito policial, ação penal, Tribunal do Júri, habeas corpus e execução penal. Plantão à noite, fins de semana e feriados.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://elizetegalassi.wbdigitalsolutions.com",
  oab: "OAB/SP nº ______",
  /** Placeholder visível até a advogada informar. */
  formacao: "Formação: ______",
  phoneDisplay: "(16) 99998-0345",
  phoneE164: "+55 16 99998-0345",
  phoneHref: "tel:+5516999980345",
  whatsappHref:
    "https://wa.me/5516999980345?text=Ol%C3%A1%2C%20Dra.%20Elizete!%20Preciso%20de%20uma%20orienta%C3%A7%C3%A3o.",
  instagram: {
    handle: "@elizetegalassiadvogada",
    href: "https://www.instagram.com/elizetegalassiadvogada/",
  },
  address: {
    street: "R. Jerônimo Ferreira dos Santos, 194",
    district: "Vila São Jorge",
    city: "Ituverava",
    state: "SP",
    zip: "14500-000",
  },
  geo: { lat: -20.3276555, lng: -47.774241 },
  mapsHref: "https://maps.google.com/?cid=8584155037662440738",
  directionsHref: "https://www.google.com/maps/dir/?api=1&destination=-20.3276555%2C-47.774241",
  wazeHref: "https://waze.com/ul?ll=-20.3276555%2C-47.774241&navigate=yes",
} as const;

export const addressLine = `${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}, ${site.address.zip}`;

export const siteConfig = {
  name: "Lifeline Dental Clinic",
  fullName: "Lifeline Dental Clinic & Cosmetic Center",
  siteUrl: "https://lifelinedentalclinic.in",
  description:
    "Book dental appointments at Lifeline Dental Clinic in Kakrola Dwarka Delhi for root canal, implants, braces, kids dentistry, cleaning, whitening and family dental care.",
  location: "Kakrola Dwarka Delhi",
  address: {
    streetAddress: "B13, Nishat Park, Sector 15 Dwarka",
    addressLocality: "Kakrola, Dwarka",
    addressRegion: "Delhi",
    postalCode: "110078",
    addressCountry: "IN"
  },
  phone: "placeholder",
  whatsapp: "placeholder",
  openingHours: "placeholder"
} as const;

export const faqItems = [
  {
    question: "Is the first consultation free?",
    answer:
      "Consultation charges depend on the case and any required X-ray. The clinic confirms details before your visit."
  },
  {
    question: "Do you treat children and elderly patients?",
    answer: "Yes. Treatment plans are adjusted for comfort, medical history, and family preferences."
  },
  {
    question: "What are your clinic timings?",
    answer: "Monday to Saturday: 10 AM - 8 PM. Sunday: 10 AM - 2 PM by appointment."
  },
  {
    question: "Do you offer EMI or payment plans?",
    answer: "Payment options may be available for selected procedures such as implants, braces, and aligners."
  },
  {
    question: "How do I book an appointment?",
    answer: "Use WhatsApp, call directly, or submit the appointment form. The team will confirm your slot."
  }
];

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: siteConfig.name,
    alternateName: siteConfig.fullName,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address
    },
    areaServed: ["Kakrola", "Dwarka", "Delhi"],
    medicalSpecialty: "Dentistry",
    priceRange: "$$",
    openingHours: siteConfig.openingHours,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "appointments",
      areaServed: "IN",
      availableLanguage: ["en", "hi"]
    }
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

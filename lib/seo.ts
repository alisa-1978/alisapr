import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta({
  title, description, path = "/", image = "/og-default.jpg", keywords, type = "website",
}: { title: string; description: string; path?: string; image?: string; keywords?: string[]; type?: "website" | "article" }): Metadata {
  const url = site.url + path;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type, locale: "en_AE", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": site.url + "/#organization",
  name: site.name,
  legalName: site.legalName,
  alternateName: ["Alisa PR", "ALISA PR Communication Consultancy"],
  url: site.url,
  logo: site.url + "/logo-alisa-pr.png",
  image: site.url + "/og-default.jpg",
  description: site.description,
  slogan: site.tagline,
  foundingDate: site.founded,
  email: site.email,
  telephone: site.phone.replace(/\s/g, ""),
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  areaServed: ["United Arab Emirates", "Saudi Arabia", "GCC", "Middle East", "Europe", "Asia", "Worldwide"],
  knowsAbout: [
    "Public relations", "Media relations", "Crisis communication", "Reputation management", "Media training",
    "Event PR", "Brand strategy", "Influencer marketing", "Social media marketing", "Meta Ads", "Search engine optimisation", "Answer engine optimisation",
    "Generative engine optimisation", "Website development", "Digital marketing",
  ],
  founder: { "@id": site.url + "/#alisa" },
  sameAs: [site.social.instagram, site.social.facebook, site.social.x, site.social.linkedinAlisa],
  contactPoint: [{ "@type": "ContactPoint", telephone: site.phone.replace(/\s/g, ""), email: site.email, contactType: "customer service", areaServed: "Worldwide", availableLanguage: ["English"] }],
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" }],
};

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": site.url + "/#alisa",
  name: site.founder,
  jobTitle: "Founder & PR Consultant",
  worksFor: { "@id": site.url + "/#organization" },
  image: site.url + "/images/alisa-portrait.webp",
  url: site.url + "/about",
  homeLocation: { "@type": "Place", name: "Dubai, United Arab Emirates" },
  knowsAbout: ["Public relations", "Media relations", "Brand strategy", "Crisis communication", "Digital marketing"],
  award: ["PR & Marketing Recognition, Business Frontier Leadership Conclave & Awards, Dubai 2026"],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "St. Andrew's College of Arts, Science & Commerce, Mumbai" },
    { "@type": "HighSchool", name: "St. Mary's Catholic High School, Dubai" },
  ],
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "Bachelor of Commerce (B.Com), First Class" },
    { "@type": "EducationalOccupationalCredential", name: "Diploma in Crisis Management, Kenyon International Emergency Services" },
    { "@type": "EducationalOccupationalCredential", name: "Certified Digital Marketing Professional" },
  ],
  sameAs: [site.social.linkedinAlisa],
};

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

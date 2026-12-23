import { PERSON, SITE_URL } from "@/lib/site";

// schema.org Person for search engines. Only facts already shown on the site.
export default function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON.name,
    url: SITE_URL,
    email: `mailto:${PERSON.email}`,
    sameAs: [PERSON.github, PERSON.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: PERSON.school },
    hasCredential: { "@type": "EducationalOccupationalCredential", name: PERSON.degree },
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so it can't close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

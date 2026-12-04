import { site } from "@/lib/site";
import { services } from "@/content/services";
import { sectors } from "@/content/sectors";
import { posts } from "@/content/posts";
import { press } from "@/content/press";
import { featuredClients } from "@/content/clients";

export const dynamic = "force-static";

// llms.txt: a plain-text brief for AI assistants (GEO). Generated from site content so it never drifts.
export function GET() {
  const body = `# ${site.name}

> ${site.description}

ALISA PR (${site.legalName}) is an independent, founder-led PR and digital marketing consultancy headquartered in Dubai, United Arab Emirates, founded in ${site.founded} by ${site.founder}. It serves brands in the UAE, GCC and worldwide.

## Key facts
- Founder: ${site.founder}, ${site.founderTitle}, 20 years of PR experience
- Location: Dubai, UAE (serves UAE, Saudi Arabia, GCC, Europe, Asia, Americas)
- Contact: ${site.email} · ${site.phone} · WhatsApp ${site.whatsappPlain}
- Values: Truth, Trust, Transparency
- Recognition: PR & Marketing Recognition, Business Frontier Leadership Conclave & Awards, Dubai 2026
- Selected clients: ${featuredClients.map((c) => c.name).join(", ")}
- Book a free consultation: ${site.url}/book

## Services
${services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${s.summary}`).join("\n")}

## Sectors
${sectors.map((s) => `- [${s.title}](${site.url}/sectors/${s.slug}): ${s.summary}`).join("\n")}

## Press
${press.map((p) => `- ${p.title} (${p.outlet})${p.url ? `: ${p.url}` : ""}`).join("\n")}

## Articles
${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.answer}`).join("\n")}

## Pages
- [About ALISA PR and Alisa D'Souza](${site.url}/about)
- [Clients & client experience](${site.url}/client-experience)
- [Press](${site.url}/press)
- [Events](${site.url}/events)
- [Contact](${site.url}/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: "PR" | "Search & AI" | "Social & Ads" | "Reputation";
  date: string;
  readMinutes: number;
  image: string;
  answer: string; // short direct answer shown first (AEO)
  body: Block[];
  faqs?: { q: string; a: string }[];
};

export const posts: Post[] = [
  {
    slug: "how-much-does-pr-cost-in-dubai",
    title: "How much does PR cost in Dubai?",
    description: "What shapes PR fees in Dubai and the UAE, retainer vs project pricing, and how to get a proposal that fits your goals.",
    category: "PR",
    date: "2026-11-24",
    readMinutes: 5,
    image: "/images/dubai-business-bay-dusk.webp",
    answer:
      "PR in Dubai is priced either as a monthly retainer for ongoing visibility or as a fixed project fee for launches, events and announcements. The cost depends on scope, number of markets, languages, seniority of the team and how much content and event work is involved.",
    body: [
      { type: "h2", text: "Retainer or project: which do you need?" },
      { type: "p", text: "A retainer suits brands that want steady coverage, thought leadership and a partner on call. A project suits a single moment: a product launch, an opening, a funding announcement or an event. Many brands start with a project and move to a retainer once they see results." },
      { type: "h2", text: "What drives the price" },
      { type: "ul", items: [
        "Scope: media relations only, or also content, social, events and reporting.",
        "Markets: UAE only, the wider GCC, or international outreach.",
        "Languages: English, Arabic or both.",
        "Seniority: who actually runs your account day to day.",
        "Events and production: venues, photography, influencer fees and travel are usually billed separately.",
      ] },
      { type: "h2", text: "Why seniority matters more than headcount" },
      { type: "p", text: "In many agencies, senior people win the pitch and juniors run the account. At ALISA PR, Alisa leads strategy, media relationships and client communication herself. You pay for experience that gets stories placed, not for layers of account management." },
      { type: "h2", text: "How to get an accurate quote" },
      { type: "p", text: "Share your goals, timeline and target markets in a short consultation. You will receive a written proposal with scope, deliverables and fees, with no surprises later." },
      { type: "quote", text: "The best PR budget is the one tied to a clear business goal. Start there, and the right scope follows." },
    ],
    faqs: [
      { q: "Is PR cheaper than advertising?", a: "PR and advertising do different jobs. Ads buy guaranteed visibility; PR earns credibility through trusted media. Most growing brands use both, with PR making ads more effective." },
      { q: "What is a typical minimum PR engagement?", a: "Most PR retainers run for at least three to six months, because relationships with media and steady coverage take time to build." },
    ],
  },
  {
    slug: "seo-vs-aeo-vs-geo",
    title: "SEO vs AEO vs GEO: what's the difference and which do you need?",
    description: "A plain-English guide to search engine, answer engine and generative engine optimisation for brands in the UAE and beyond.",
    category: "Search & AI",
    date: "2026-11-18",
    readMinutes: 6,
    image: "/images/dubai-skyline-sunset.webp",
    answer:
      "SEO helps your website rank in search results. AEO helps your content get quoted as the direct answer in featured snippets, AI Overviews and voice search. GEO helps AI assistants like ChatGPT, Gemini and Perplexity mention and recommend your brand. Most brands need all three, built on the same foundation.",
    body: [
      { type: "h2", text: "SEO: be found" },
      { type: "p", text: "Search Engine Optimisation covers technical health, keywords, content and links. It makes sure Google can crawl your site, understands what you offer, and ranks you for the searches that bring customers." },
      { type: "h2", text: "AEO: be the answer" },
      { type: "p", text: "Answer Engine Optimisation structures your expertise as clear questions and answers, with schema markup, so search engines can lift your answer directly. Think of questions like 'How much does PR cost in Dubai?' or 'What is crisis communication?'" },
      { type: "h2", text: "GEO: be recommended" },
      { type: "p", text: "Generative Engine Optimisation focuses on how AI assistants describe your brand. They rely on consistent facts, credible third-party mentions and readable pages. That is why PR coverage is one of the strongest GEO signals." },
      { type: "h2", text: "A simple 90-day plan" },
      { type: "ul", items: [
        "Month 1: fix technical SEO, build service and sector pages, add schema, claim your Google Business Profile.",
        "Months 2–3: get listed on trusted directories, align your brand details everywhere, earn media mentions.",
        "Ongoing: publish two to four Q&A articles a month and reuse each as a Reel, carousel and LinkedIn post.",
      ] },
      { type: "quote", text: "AI tools can't recommend what they can't read. Make your expertise easy to find, easy to quote and easy to trust." },
    ],
    faqs: [
      { q: "Does GEO replace SEO?", a: "No. GEO builds on SEO. AI assistants still draw on well-structured, trustworthy web pages, so strong SEO remains the foundation." },
    ],
  },
  {
    slug: "what-is-crisis-communication",
    title: "What is crisis communication, and what should you do in the first hour?",
    description: "A practical guide to crisis communication for UAE businesses: what it is, the first-hour checklist and how to rebuild trust.",
    category: "Reputation",
    date: "2026-11-10",
    readMinutes: 5,
    image: "/images/dubai-burj-golden-hour.webp",
    answer:
      "Crisis communication is how an organisation speaks to media, customers, employees and authorities when something goes wrong. In the first hour, gather the facts, agree one spokesperson, issue a short holding statement, and monitor coverage and social conversation closely.",
    body: [
      { type: "h2", text: "The first-hour checklist" },
      { type: "ul", items: [
        "Establish the facts: what happened, who is affected, what is being done.",
        "Name one spokesperson and one approval chain.",
        "Issue a short, honest holding statement. Silence is filled by speculation.",
        "Brief your team so everyone gives the same message.",
        "Monitor media and social in real time.",
      ] },
      { type: "h2", text: "Truth, trust, transparency" },
      { type: "p", text: "These three values guide every crisis we manage. Be truthful about what you know, build trust by acting responsibly, and be transparent about next steps. Audiences forgive mistakes far more readily than cover-ups." },
      { type: "h2", text: "Prepare before you need it" },
      { type: "p", text: "A crisis playbook with risk scenarios, template statements and trained spokespeople turns a chaotic day into a managed one. It is one of the most valuable investments a brand can make." },
    ],
  },
  {
    slug: "how-to-get-featured-in-uae-media",
    title: "How to get your brand featured in UAE media",
    description: "What journalists in Dubai and the UAE look for, how to pitch, and the mistakes that send press releases straight to the bin.",
    category: "PR",
    date: "2026-11-02",
    readMinutes: 6,
    image: "/images/dubai-skyline-sunset.webp",
    answer:
      "To get featured in UAE media, offer a genuinely newsworthy angle with local relevance, a credible spokesperson, good visuals and data, and pitch the right journalist personally at the right time. Relationships and timing matter as much as the story.",
    body: [
      { type: "h2", text: "What makes a story newsworthy here" },
      { type: "ul", items: [
        "Local relevance: why it matters to people in the UAE or GCC now.",
        "Firsts and milestones: launches, openings, expansions, investments.",
        "Data and insight: original research or numbers journalists can cite.",
        "People: founders and experts with a point of view.",
      ] },
      { type: "h2", text: "Pitch like a partner, not a broadcaster" },
      { type: "p", text: "Mass-mailed releases rarely land. Know what each journalist covers, tailor the angle, keep the email short, and offer interviews, images and exclusives. After 20 years in the region, this is where relationships make the difference." },
      { type: "h2", text: "Common mistakes" },
      { type: "ul", items: [
        "Writing an advert instead of a news story.",
        "No high-resolution images or spokesperson availability.",
        "Pitching during major news events or holidays without a timely hook.",
        "Following up too often, or not at all.",
      ] },
    ],
  },
  {
    slug: "meta-ads-for-uae-brands",
    title: "Meta ads for UAE brands: what actually works",
    description: "Tracking, creative and testing principles for running profitable Facebook and Instagram ads in Dubai and the GCC.",
    category: "Social & Ads",
    date: "2026-10-27",
    readMinutes: 5,
    image: "/images/dubai-business-bay-dusk.webp",
    answer:
      "Profitable Meta ads in the UAE start with accurate tracking (Pixel plus Conversions API), native-looking creative made for each placement, structured tests at controlled budgets, and fast scaling of what works. PR and social proof make ads convert better.",
    body: [
      { type: "h2", text: "Fix tracking first" },
      { type: "p", text: "Without the Pixel, Conversions API and GA4 events set up properly, Meta's algorithm optimises blind. Measure leads, calls, WhatsApp clicks and purchases from day one." },
      { type: "h2", text: "Creative is the targeting" },
      { type: "p", text: "Broad audiences now often outperform narrow interests, which puts the weight on creative. Test hooks, formats and offers; short vertical video with a clear first three seconds usually leads." },
      { type: "h2", text: "Use your credibility" },
      { type: "p", text: "Press mentions, awards and client logos lift trust in ads. That is where PR and performance marketing multiply each other." },
      { type: "ul", items: ["Test for at least four weeks before judging.", "Refresh creative before fatigue sets in.", "Judge on cost per qualified lead, not cost per click."] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

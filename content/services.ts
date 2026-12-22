export type Service = {
  slug: string;
  title: string;
  short: string;
  /** Shorter name for the Services menu, footer and cards, so it fits on one line. Falls back to `short`. */
  menu?: string;
  group: "pr" | "growth";
  icon: string;
  summary: string;
  headline: string;
  intro: string;
  included: string[];
  approach: { title: string; text: string }[];
  outcomes: string[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  highlight?: string;
  pillars?: { icon: string; title: string; tag?: string; text: string; items: string[] }[];
  stack?: { layer: string; desc: string; tech: string; color: string }[];
  why?: {
    title: string;
    intro: string;
    stats: { value: string; label: string }[];
    reasons: { icon: string; title: string; text: string }[];
    compare: { criteria: string; freelancer: string; agency: string; us: string }[];
  };
};

export const services: Service[] = [
  {
    slug: "public-relations",
    title: "PR & Media Relations",
    short: "PR & Media Relations",
    group: "pr",
    icon: "Megaphone",
    summary: "Press releases, editorial features, industry thought leadership, executive interviews, expert commentary, opinion pieces and media coverage.",
    headline: "Earned media that builds real credibility.",
    intro:
      "Twenty years of relationships with editors, journalists and broadcasters across the UAE and Middle East mean your story reaches the right desk, framed the right way. Alisa leads every account personally, from the first pitch to the final coverage report.",
    included: [
      "PR & social media strategy and planning",
      "Publicity campaigns and media relations",
      "Press releases, biographies, company profiles and fact sheets",
      "Spokesperson profiling and interview placement",
      "Newsletters, press kits, website content and blogs",
      "Media and influencer outreach",
      "Strategic partnerships",
      "Multilingual translation",
      "Media monitoring and coverage reporting",
    ],
    approach: [
      { title: "Listen & research", text: "We audit your brand, competitors and media landscape to find the angles journalists will actually care about." },
      { title: "Shape the narrative", text: "Key messages, proof points and story hooks, packaged into a press kit and a 90-day media calendar." },
      { title: "Pitch & place", text: "Targeted, personal outreach to print, broadcast, digital and podcast media across the UAE, GCC and international titles." },
      { title: "Measure & amplify", text: "Monthly coverage reports with reach and sentiment, plus every win repurposed across social, web and sales decks." },
    ],
    outcomes: ["Coverage in trusted regional and international titles", "A clear, consistent brand story", "Spokespeople the media call first"],
    faqs: [
      { q: "What does a PR agency in Dubai actually do?", a: "A PR agency earns media coverage and builds your reputation. That means crafting your story, writing press materials, pitching journalists, managing interviews and events, handling crises, and reporting on results. ALISA PR does all of this with Alisa personally leading strategy and media relationships." },
      { q: "How long before we see PR results?", a: "Most brands see first coverage within 4–8 weeks of launch, once messaging and press materials are ready. Reputation compounds, so the strongest results come from consistent activity over 6–12 months." },
      { q: "Do you work with brands outside the UAE?", a: "Yes. ALISA PR is headquartered in Dubai and works with brands entering or growing in the Middle East, and with regional brands reaching audiences in Europe, Asia and the Americas." },
      { q: "Do you offer PR on retainer or per project?", a: "Both. Ongoing retainers suit brands that need steady visibility; project fees suit launches, events, announcements or crisis support. You get a clear proposal after a free 1-hour consultation." },
    ],
    metaTitle: "PR Agency in Dubai | Media Relations & Brand PR | ALISA PR",
    metaDescription:
      "Founder-led PR agency in Dubai. Media relations, press releases, spokesperson profiling and publicity campaigns across the UAE, GCC and worldwide. Book a free consultation with Alisa D'Souza.",
    keywords: ["PR agency Dubai", "public relations UAE", "media relations Dubai", "press release distribution UAE"],
  },
  {
    slug: "brand-strategy-communications",
    title: "Brand Strategy & Communications",
    short: "Brand Strategy & Communications",
    menu: "Brand Strategy & Comms",
    group: "pr",
    icon: "Palette",
    summary: "Brand positioning, messaging, corporate profiling, communications strategy and brand development.",
    headline: "A clear brand story, told consistently.",
    intro:
      "Before the press release comes the positioning. ALISA PR helps you define who you are, what you stand for and how you should sound, then turns it into messaging, corporate profiles and a communications plan your whole team can use, across PR, social, search and sales.",
    included: [
      "Brand positioning and differentiation",
      "Key messages and messaging frameworks",
      "Corporate profiles, boilerplates and fact sheets",
      "Communications strategy and annual PR plans",
      "Brand voice and tone guidelines",
      "Brand development for launches and new markets",
      "Stakeholder and internal communications",
    ],
    approach: [
      { title: "Discover", text: "Conversations with your leadership, plus a review of your audience, competitors and how your brand shows up today." },
      { title: "Define", text: "Positioning, messaging pillars and proof points that set you apart and that the media will find credible." },
      { title: "Develop", text: "Corporate profile, boilerplate, voice guidelines and a communications calendar your team can work from." },
      { title: "Deliver", text: "Roll the story out across PR, social, website and sales materials, and review it as the business grows." },
    ],
    outcomes: ["Positioning that sets you apart", "One consistent message on every channel", "A communications plan your team can act on"],
    faqs: [
      { q: "What is the difference between brand strategy and PR?", a: "Brand strategy defines what you stand for and how you talk about it. PR earns attention for that story in the media. Getting the positioning and messaging right first makes every pitch, interview and post sharper." },
      { q: "Do you work with brands entering the UAE?", a: "Yes. Many clients come to ALISA PR when launching in the UAE or GCC, and need messaging that works for regional media and audiences while staying true to their global brand." },
      { q: "How long does a brand messaging project take?", a: "It depends on the size of the business and how many people need to be involved. You get a clear scope and timeline in your proposal after a free consultation." },
    ],
    metaTitle: "Brand Strategy & Communications Dubai | Positioning & Messaging | ALISA PR",
    metaDescription:
      "Brand positioning, messaging, corporate profiling and communications strategy in Dubai. Founder-led by Alisa D'Souza, with 20+ years in PR and marketing.",
    keywords: ["brand strategy Dubai", "brand positioning UAE", "corporate communications Dubai", "messaging framework", "communications strategy UAE"],
  },
  {
    slug: "reputation-crisis-communication",
    title: "Reputation & Crisis Management",
    short: "Reputation & Crisis Management",
    menu: "Reputation & Crisis",
    group: "pr",
    icon: "ShieldCheck",
    summary: "Reputation building, crisis communication, stakeholder engagement and reputation protection.",
    headline: "When the story turns, you need a steady voice.",
    intro:
      "Crisis communication is about truth, speed and control. We prepare you before anything happens, and stand beside you when it does, with holding statements, media handling and a plan to rebuild trust.",
    included: [
      "Crisis readiness audits and playbooks",
      "Holding statements and Q&A documents",
      "24/7 media handling during live issues",
      "Social listening and escalation",
      "Spokesperson preparation under pressure",
      "Post-crisis reputation recovery",
    ],
    approach: [
      { title: "Prepare", text: "Map risk scenarios, approval chains and spokespeople before you need them." },
      { title: "Respond", text: "Fast, factual statements and one consistent voice across media and social." },
      { title: "Contain", text: "Monitor coverage and conversation in real time, correcting inaccuracies quickly." },
      { title: "Rebuild", text: "A recovery plan of proof points, positive stories and stakeholder outreach." },
    ],
    outcomes: ["A playbook your team can follow", "Faster, calmer response", "Trust restored with media and customers"],
    faqs: [
      { q: "What is crisis communication?", a: "Crisis communication is how an organisation speaks to the media, customers, staff and regulators when something goes wrong. Done well, it limits damage by being fast, factual and consistent, and it protects long-term trust." },
      { q: "Can you help if a crisis is already happening?", a: "Yes. Message Alisa on WhatsApp for the fastest response. We can usually have a holding statement and media plan ready the same day." },
    ],
    metaTitle: "Crisis Communication & Reputation Management Dubai | ALISA PR",
    metaDescription:
      "Crisis communication and reputation management in Dubai and the GCC. Playbooks, holding statements, media handling and recovery led by Alisa D'Souza.",
    keywords: ["crisis communication Dubai", "reputation management UAE", "crisis PR agency"],
  },
  {
    slug: "influencer-creator-marketing",
    title: "Influencer & Creator Marketing",
    short: "Influencer & Creator Marketing",
    menu: "Influencer & Creators",
    group: "pr",
    icon: "Clapperboard",
    summary: "Influencer partnerships, creator collaborations, brand advocacy and audience engagement.",
    headline: "Creators who genuinely fit your brand.",
    intro:
      "The right creator voice builds trust faster than any ad. ALISA PR finds influencers and creators who match your audience and values, manages each partnership end to end, and makes sure every collaboration tells the same story as your PR.",
    included: [
      "Influencer and creator identification and vetting",
      "Partnership outreach, negotiation and agreements",
      "Campaign concepts and creative briefs",
      "Product seeding and gifting",
      "Influencer events, launches and experiences",
      "Brand ambassador and advocacy programmes",
      "Content approvals, usage rights and disclosure",
      "Reporting on reach, engagement and content performance",
    ],
    approach: [
      { title: "Match", text: "Shortlist creators on audience fit, engagement quality, brand safety and the permits required to advertise in the UAE." },
      { title: "Brief", text: "Agree the concept, key messages, deliverables, timelines and usage rights before anything is posted." },
      { title: "Manage", text: "Handle agreements, product delivery, approvals and scheduling so content goes live on time and on message." },
      { title: "Measure", text: "Report on reach, engagement and content performance, and carry the lessons into the next campaign." },
    ],
    outcomes: ["Authentic content from voices your audience trusts", "Campaigns that support your PR story", "Clear reporting on what each creator delivered"],
    faqs: [
      { q: "Do you only work with big influencers?", a: "No. Depending on your goals we work with established names, niche experts and micro-creators. Smaller creators often bring a more engaged, better-matched audience." },
      { q: "How do you choose the right creators?", a: "We look at audience demographics, engagement quality, past brand work, tone and brand safety, and check that they hold the permits required to promote brands in the UAE." },
      { q: "Can influencer marketing run alongside PR?", a: "Yes, and it works best that way. Launches, events and announcements land harder when media coverage and creator content tell the same story at the same time." },
    ],
    metaTitle: "Influencer & Creator Marketing Dubai | Influencer Agency UAE | ALISA PR",
    metaDescription:
      "Influencer partnerships, creator collaborations, brand advocacy and influencer events in Dubai and the UAE, managed end to end by ALISA PR.",
    keywords: ["influencer marketing Dubai", "influencer agency UAE", "creator marketing Dubai", "influencer partnerships UAE", "brand ambassadors Dubai"],
  },
  {
    slug: "media-training",
    title: "Media Training & Executive Profiling",
    short: "Media Training & Executive Profiling",
    menu: "Media Training & Profiling",
    group: "pr",
    icon: "Mic",
    summary: "Spokesperson training, executive visibility, leadership profiling and interview preparation.",
    headline: "Become the voice journalists call first.",
    intro:
      "Great coverage depends on great spokespeople. We train founders and executives to deliver clear messages on camera, on air and in print, then build their profile as go-to experts in their field.",
    included: [
      "One-to-one and group media training",
      "Mock TV, radio and print interviews",
      "Key message development",
      "Executive bios and thought-leadership articles",
      "LinkedIn profile positioning",
      "Speaker and panel opportunities",
    ],
    approach: [
      { title: "Assess", text: "Understand your story, strengths and the questions you dread." },
      { title: "Craft", text: "Three key messages with proof points and memorable soundbites." },
      { title: "Rehearse", text: "Realistic mock interviews with recorded playback and feedback." },
      { title: "Position", text: "Bylines, interviews and panels that build lasting authority." },
    ],
    outcomes: ["Composure in tough interviews", "Messages that land", "A recognised industry voice"],
    faqs: [
      { q: "Who needs media training?", a: "Anyone who will speak for your brand: founders, CEOs, doctors, technical experts and regional managers. It is especially valuable before a launch, funding announcement or sensitive story." },
    ],
    metaTitle: "Media Training Dubai | Spokesperson & Executive Profiling | ALISA PR",
    metaDescription:
      "Media training and spokesperson profiling in Dubai. Mock interviews, key messages and thought-leadership positioning for founders and executives.",
    keywords: ["media training Dubai", "spokesperson training UAE", "executive profiling"],
  },
  {
    slug: "events-launches",
    title: "Events, Launches & Experiential Marketing",
    short: "Events, Launches & Experiential",
    menu: "Events & Experiential",
    group: "pr",
    icon: "PartyPopper",
    summary: "Product launches, media events, press conferences, brand activations and experiential campaigns.",
    headline: "Moments made for headlines.",
    intro:
      "From intimate media round tables to full-scale launches, we plan events with one goal: coverage and conversation. Guest lists, media and influencer invites, run-of-show and follow-up are all handled.",
    included: [
      "Press conferences and media gatherings",
      "Product and service launches",
      "Round tables and executive dinners",
      "FAM trips for journalists and creators",
      "Influencer and VIP guest management",
      "Award entries and ceremonies",
    ],
    approach: [
      { title: "Concept", text: "An idea built around a story the media will want to tell." },
      { title: "Invite", text: "Curated media, influencer and VIP lists with personal follow-up." },
      { title: "Deliver", text: "Run-of-show, briefing packs, interviews and on-site PR management." },
      { title: "Extend", text: "Press releases, photography and content that keep the event working for weeks." },
    ],
    outcomes: ["Full rooms of the right people", "Same-week coverage", "Content for months"],
    faqs: [
      { q: "Do you manage events outside Dubai?", a: "Yes. We manage media events across the UAE and support launches in the wider GCC with trusted local partners." },
    ],
    metaTitle: "Event PR & Product Launches Dubai | Press Conferences | ALISA PR",
    metaDescription:
      "Event PR in Dubai: press conferences, product launches, media round tables, FAM trips and influencer events planned for coverage.",
    keywords: ["event PR Dubai", "product launch PR UAE", "press conference Dubai"],
  },
  {
    slug: "social-media-content",
    title: "Social Media & Content Marketing",
    short: "Social Media & Content Marketing",
    menu: "Social & Content",
    group: "growth",
    icon: "Sparkles",
    summary: "Content strategy, social media management, digital storytelling and community engagement.",
    headline: "Content with a point of view.",
    intro:
      "We plan, create and manage social content that sounds like you and works for your goals: Reels, carousels, stories, photography and LinkedIn thought leadership, plus creator collaborations that put your brand in front of the right audiences across the UAE and beyond.",
    included: [
      "Social media strategy and monthly content calendars",
      "Reels, carousels, stories and short-form video",
      "Photography and shoot direction",
      "Copywriting in English (Arabic on request)",
      "Community management and DM handling",
      "Influencer marketing and creator partnerships",
      "LinkedIn content for founders and leaders",
      "Email newsletters and content repurposing",
      "Monthly analytics and insights",
    ],
    pillars: [
      { icon: "CalendarRange", title: "Strategy & calendars", text: "A clear plan of what to post, where and why, tied to business goals.", items: ["Audience & competitor audit", "3–5 content pillars", "Monthly content calendar"] },
      { icon: "Clapperboard", title: "Content creation", text: "Native, on-brand content built for each platform.", items: ["Reels & short-form video", "Carousels & static posts", "Photography direction"] },
      { icon: "MessagesSquare", title: "Community & creators", text: "Conversations, partnerships and reach beyond your own followers.", items: ["Community management", "Influencer & creator campaigns", "UGC programmes"] },
    ],
    approach: [
      { title: "Audit", text: "What is working, what is not, and where your audience actually spends time." },
      { title: "Pillars", text: "Three to five content pillars tied to business goals and brand voice." },
      { title: "Create", text: "A steady rhythm of native content for Instagram, LinkedIn, TikTok and more." },
      { title: "Optimise", text: "Monthly reviews of reach, saves, shares and leads to sharpen what comes next." },
    ],
    outcomes: ["Consistent, on-brand presence", "Growing, engaged community", "Content that supports PR and sales"],
    faqs: [
      { q: "Which platforms should my brand be on in the UAE?", a: "Most consumer brands in the UAE do best on Instagram and TikTok; B2B and founder-led brands on LinkedIn. We recommend a focused mix based on your audience rather than being everywhere." },
      { q: "How many posts a month do you create?", a: "It depends on the platform mix and goals. Most brands start with 12–20 pieces a month across feed, Reels and stories, scaled up once we see what performs." },
    ],
    metaTitle: "Social Media Management & Content Creation Dubai | ALISA PR",
    metaDescription:
      "Social media management and content creation in Dubai: strategy, Reels, carousels, photography, community management and influencer marketing.",
    keywords: ["social media management Dubai", "content creation agency UAE", "influencer marketing Dubai", "social media agency Dubai"],
  },
  {
    slug: "meta-ads-performance-marketing",
    title: "Digital Marketing & Paid Advertising",
    short: "Digital Marketing & Paid Advertising",
    menu: "Digital & Paid Ads",
    group: "growth",
    icon: "Target",
    summary: "Meta Ads, paid campaigns, audience targeting, campaign optimisation and performance marketing.",
    headline: "Ad spend that earns its keep.",
    intro:
      "We run Meta ads on Facebook and Instagram, with Google and LinkedIn where they fit, against clear targets: cost per lead, return on ad spend and revenue. Creative, targeting and tracking are designed together, and you see every dirham.",
    included: [
      "Meta Ads (Facebook & Instagram) strategy and management",
      "Lead generation, WhatsApp and click-to-message campaigns",
      "E-commerce, catalogue and retargeting campaigns",
      "Google Search & Performance Max and LinkedIn Ads where relevant",
      "Ad creative production and A/B testing",
      "Meta Pixel, Conversions API and GA4 tracking",
      "Landing page optimisation",
      "Weekly optimisation and monthly ROI reporting",
    ],
    pillars: [
      { icon: "Crosshair", title: "Campaign strategy", text: "The right objective, audience and offer for every stage of the funnel.", items: ["Awareness, lead & sales funnels", "Audience & lookalike building", "Budget planning"] },
      { icon: "Palette", title: "Creative that converts", text: "Thumb-stopping ads designed for each placement.", items: ["Video, carousel & static ads", "Hook & offer testing", "Regular creative refresh"] },
      { icon: "Gauge", title: "Tracking & optimisation", text: "Every lead measured, every dirham accounted for.", items: ["Pixel + Conversions API", "Weekly optimisation", "Plain-English ROI reports"] },
    ],
    approach: [
      { title: "Track", text: "Set up Pixel, Conversions API and GA4 events so every lead, call and WhatsApp click is measured." },
      { title: "Test", text: "Launch structured tests of audiences, offers and creative at controlled budgets." },
      { title: "Scale", text: "Move budget to winners and refresh creative before fatigue sets in." },
      { title: "Report", text: "Plain-English reports on leads, cost per result and revenue impact." },
    ],
    outcomes: ["Lower cost per lead", "Clear ROI reporting", "Campaigns that scale profitably"],
    faqs: [
      { q: "What budget do I need for Meta ads in the UAE?", a: "It depends on your goal and market, but we recommend enough budget to test properly for at least four weeks. We will suggest a test budget in your proposal and scale only what performs." },
      { q: "Do you create the ad creative?", a: "Yes. Our content team produces static, carousel and video ads designed for each placement, and we test multiple versions to find what converts." },
    ],
    metaTitle: "Meta Ads Agency Dubai | Paid Social & Performance Marketing | ALISA PR",
    metaDescription:
      "Meta Ads (Facebook & Instagram) and performance marketing in Dubai. Lead generation, e-commerce and retargeting campaigns with transparent ROI.",
    keywords: ["Meta ads agency Dubai", "Facebook ads UAE", "Instagram ads Dubai", "performance marketing Dubai", "paid social agency"],
  },
  {
    slug: "seo-aeo-geo-website-development",
    title: "SEO, AEO, GEO & Website Development",
    short: "SEO, AEO, GEO & Website Development",
    menu: "SEO & Websites",
    group: "growth",
    icon: "Search",
    summary: "Search engine optimisation, answer engine optimisation, generative engine optimisation, AI search visibility and website development.",
    highlight: "Basic website live in 48 hours",
    headline: "Be found, be the answer, and convert.",
    intro:
      "Your website is where PR, ads and search all land, and search now has three fronts. SEO gets you ranking on Google, AEO makes your content the direct answer in featured snippets and AI Overviews, and GEO gets your brand recommended by name in ChatGPT, Gemini and Perplexity. We build fast, secure, conversion-focused websites with all three built in from day one, powered by PR-led authority. Need to be online fast? We can deliver a basic website with a polished look and feel and good UI/UX within 48 hours.",
    included: [
      "Technical SEO audit and fixes (speed, indexing, structure)",
      "Keyword research and mapping",
      "Service, sector and location pages",
      "Google Business Profile optimisation and reviews",
      "Q&A content and FAQ schema for featured snippets",
      "AI visibility audits across ChatGPT, Gemini and Perplexity",
      "Consistent brand facts across directories and listings",
      "Digital PR links and media mentions",
      "GA4, Search Console and monthly ranking reports",
      "Basic website with polished UI/UX in 48 hours",
      "Brand and marketing websites",
      "E-commerce storefronts",
      "Landing pages and conversion paths",
      "Custom web apps, portals and SaaS products",
      "AWS cloud infrastructure and DevOps",
      "AI assistants and workflow automation",
      "Dashboards and analytics",
      "Performance and security audits",
    ],
    pillars: [
      { icon: "Search", tag: "SEO", title: "Search Engine Optimisation", text: "Rank for the searches that bring customers to your website.", items: ["Technical SEO & Core Web Vitals", "Keywords & on-page content", "Local SEO & Google Business Profile", "PR-led link building"] },
      { icon: "MessageCircleQuestion", tag: "AEO", title: "Answer Engine Optimisation", text: "Become the answer Google and voice assistants choose.", items: ["Question research from real queries", "Q&A content built for snippets", "FAQ, Service & Organisation schema", "AI Overview-ready formatting"] },
      { icon: "Bot", tag: "GEO", title: "Generative Engine Optimisation", text: "Get recommended by name in ChatGPT, Gemini and Perplexity.", items: ["AI visibility audit & tracking", "Consistent brand facts everywhere", "Citations on trusted media", "llms.txt & AI-crawler-friendly pages"] },
      { icon: "Code2", title: "Full-stack product engineering", text: "Web apps, portals and SaaS products built end to end: responsive frontend, Node.js APIs and a well-designed database.", items: ["React / Next.js frontends", "Node.js services & REST APIs", "Auth, payments & integrations"] },
      { icon: "Cloud", title: "AWS cloud & DevOps", text: "Production infrastructure on AWS from scratch: secure, automated and ready to scale with demand.", items: ["Infrastructure setup & IaC", "CI/CD pipelines & monitoring", "Autoscaling, CDN & cost control"] },
      { icon: "WandSparkles", title: "AI integration & automation", text: "Put AI and automation to work with assistants, smart workflows and integrations that remove manual effort.", items: ["LLM features & chat assistants", "Email, WhatsApp & CRM workflows", "Data sync across your tools"] },
      { icon: "LayoutTemplate", title: "Websites & e-commerce", text: "Fast, trustworthy websites and storefronts designed to turn visitors into customers.", items: ["Basic website live in 48 hours", "Brand & marketing websites", "E-commerce storefronts & landing pages"] },
      { icon: "ChartNoAxesCombined", title: "Dashboards & analytics", text: "One shared view of orders, revenue and demand sources, so every decision is backed by data.", items: ["Revenue & order reporting", "Source attribution", "Custom admin portals"] },
      { icon: "Gauge", title: "Performance & security audits", text: "A senior review of existing products to fix what slows them down or puts them at risk.", items: ["Core Web Vitals & load speed", "Security hardening (CSP, SRI, headers)", "Architecture & cloud-cost review"] },
    ],
    stack: [
      { layer: "Experience", desc: "Websites, web apps, portals & dashboards", tech: "React · Next.js · TypeScript · Material UI", color: "#f59e3b" },
      { layer: "Backend", desc: "APIs, business logic & integrations", tech: "Node.js · Express · REST APIs · Webhooks", color: "#9cbf6e" },
      { layer: "Data", desc: "Storage, caching & reporting", tech: "PostgreSQL · MongoDB · DynamoDB · Redis", color: "#4a90c2" },
      { layer: "Cloud", desc: "Infrastructure, delivery & scale on AWS", tech: "EC2 / Lambda · S3 + CloudFront · RDS · CI/CD", color: "#ec5b13" },
      { layer: "AI", desc: "Assistants, automation & AI-accelerated delivery", tech: "LLM APIs · AI agents · Workflow automation", color: "#8f5a3c" },
    ],
    why: {
      title: "One team that builds, ships and scales it all.",
      intro: "Growing businesses often juggle a designer, a developer, a cloud consultant and an agency. We replace those hand-offs with one senior, AI-first team that is accountable for the outcome.",
      stats: [
        { value: "33", label: "products live in production" },
        { value: "4+", label: "years shipping production software" },
        { value: "2–4×", label: "growth our builds are designed to handle" },
        { value: "100%", label: "of code & cloud owned by you" },
      ],
      reasons: [
        { icon: "Layers", title: "One team, idea to production", text: "Design, frontend, backend, cloud and automation under one accountable team. No hand-offs, no finger-pointing." },
        { icon: "WandSparkles", title: "AI-first delivery", text: "AI accelerates architecture, coding and testing, and a senior engineer reviews every change before it ships." },
        { icon: "Cloud", title: "Built on AWS to scale", text: "Autoscaling, CDN and managed databases from day one, so 2–4× growth never means a rebuild." },
        { icon: "ShieldCheck", title: "Banking-grade security", text: "Practices drawn from regulated fintech: secure headers, least-privilege access and audited dependencies." },
        { icon: "ChartNoAxesCombined", title: "Measured by outcomes", text: "Analytics and dashboards built in, so you track orders, leads and revenue, not just a launch date." },
        { icon: "KeyRound", title: "You own everything", text: "Code, AWS account, domains and data stay in your name, with documentation and a clean handover." },
      ],
      compare: [
        { criteria: "End-to-end ownership (UI → API → cloud)", freelancer: "Usually one layer", agency: "Split across teams", us: "One accountable team" },
        { criteria: "Speed to first release", freelancer: "Varies", agency: "Slow, process-heavy", us: "Basic website in 48 hours" },
        { criteria: "Production-grade cloud setup", freelancer: "Often skipped", agency: "Extra cost", us: "Included from day one" },
        { criteria: "Security standards", freelancer: "Ad hoc", agency: "Depends on the team", us: "Banking-grade by default" },
        { criteria: "Direct access to a senior engineer", freelancer: "Yes", agency: "Via account managers", us: "Always" },
        { criteria: "You own the code and infrastructure", freelancer: "Sometimes", agency: "Sometimes", us: "Always" },
      ],
    },
    approach: [
      { title: "Audit & plan", text: "Review your current site, rankings, AI visibility and competitors, then agree goals, scope and success metrics." },
      { title: "Build & fix", text: "Design and build the website or fix the existing one: speed, structure, schema, service and sector pages, tracking." },
      { title: "Earn authority", text: "Consistent brand facts, Google Business Profile, Q&A content and media mentions through Alisa's PR network." },
      { title: "Measure & grow", text: "Monthly reports on rankings, traffic, AI mentions, leads and site performance, with a clear list of next improvements." },
    ],
    outcomes: ["Basic website live within 48 hours", "Higher Google rankings and AI answer visibility", "Fast, secure, mobile-first builds", "More enquiries and conversions"],
    faqs: [
      { q: "What is the difference between SEO, AEO and GEO?", a: "SEO helps your website rank in Google results. AEO structures your content so search engines quote it as the direct answer. GEO improves how often and how accurately AI assistants like ChatGPT, Gemini and Perplexity recommend your brand. They share the same foundation, so we run them together." },
      { q: "How long does it take to rank on Google?", a: "Technical fixes can show impact within weeks, but meaningful ranking and traffic growth usually takes 3–6 months of consistent work, depending on competition." },
      { q: "Why does PR help with SEO and GEO?", a: "Search engines and AI tools trust brands that credible third-party sites mention. Coverage in respected publications is one of the strongest authority signals, and that's ALISA PR's home ground." },
      { q: "What KPIs do you report on?", a: "Search impressions, keyword rankings, organic and branded traffic, AI assistant mentions, engagement and, most importantly, conversions and leads." },
      { q: "How long does a website take?", a: "A basic website with a polished look and feel and good UI/UX can be live within 48 hours. A fuller brand website typically takes 3–6 weeks; e-commerce stores and custom web apps take longer depending on scope. You get a working demo every week." },
      { q: "Can you really build a website in 48 hours?", a: "Yes, for a basic website. Share your logo, brand colours, key content and images, and within 48 hours you get a responsive, professionally designed site with clear navigation, a contact form or WhatsApp button and on-page SEO basics, live on your domain. You can grow it later with more pages, e-commerce or custom features." },
      { q: "What does \"end to end\" include?", a: "Discovery, UI/UX design, frontend, Node.js backend and APIs, database design, AWS infrastructure, CI/CD, monitoring and post-launch support. You can also choose only the parts you need." },
      { q: "How does AI make delivery faster?", a: "AI helps with scaffolding, code generation, tests, documentation and reviews, while a senior engineer owns the architecture and reviews every change. You get speed without cutting corners." },
      { q: "Can you work with our existing website, code or cloud?", a: "Yes. We audit what exists, fix the highest-risk issues first (performance, security and cost) and improve step by step, without forcing a rewrite." },
      { q: "Who owns the code and hosting?", a: "You do. Everything is set up in your own accounts from the start: code repository, AWS, domains and data." },
      { q: "What happens after launch?", a: "Monitoring, a prioritised improvement backlog and optional ongoing support for new features, scaling and optimisation." },
      { q: "Do you handle everything from design to hosting?", a: "Yes. One team covers design, frontend, backend, data, AWS cloud and AI, coordinated with your PR and marketing by Alisa, so your website, campaigns and search all work together." },
    ],
    metaTitle: "SEO, AEO, GEO & Website Development Dubai | ALISA PR",
    metaDescription:
      "SEO, Answer Engine Optimisation, Generative Engine Optimisation, AI search visibility and website development in Dubai. Basic websites live in 48 hours, powered by PR-led authority.",
    keywords: ["SEO agency Dubai", "AEO", "GEO", "AI search optimisation UAE", "website development Dubai", "website in 48 hours Dubai", "web app development UAE"],
  },
  {
    slug: "media-production",
    title: "Media Production",
    short: "Media Production",
    menu: "Media Production & Content",
    group: "growth",
    icon: "Camera",
    summary: "Photography, Videography, Creative Design & Content",
    headline: "Your story, brought to life.",
    intro:
      "Bringing your brand story to life through compelling visuals and creative content that make your PR campaigns, events and announcements stand out.",
    included: [
      "Corporate & executive photography",
      "Event photography & videography",
      "Interviews, promotional videos & Reels",
      "Campaign creatives & social media visuals",
      "Press kits & branded assets",
      "Video editing & highlight films",
      "Media walls, backdrops & stage branding",
      "Signage, banners & event materials",
      "Concept, styling & on-site direction",
    ],
    pillars: [
      { icon: "Camera", title: "Photography", text: "Corporate, executive, event and brand photography.", items: ["Corporate & executive portraits", "Event photography", "Brand photography"] },
      { icon: "Video", title: "Videography", text: "Professional interviews, promotional videos, Reels and event highlights.", items: ["Professional interviews", "Promotional videos & Reels", "Event highlights"] },
      { icon: "Palette", title: "Design & Graphics", text: "Campaign creatives, social media visuals, press kits and branded assets.", items: ["Campaign creatives", "Social media visuals", "Press kits & branded assets"] },
      { icon: "Clapperboard", title: "Media Production", text: "Video editing, storytelling, highlight films and ready-to-publish content.", items: ["Video editing", "Storytelling & highlight films", "Ready-to-publish content"] },
      { icon: "PartyPopper", title: "Event Branding & Collateral", text: "Media walls, backdrops, stage branding, signage, banners and event materials.", items: ["Media walls & backdrops", "Stage branding & signage", "Banners & event materials"] },
      { icon: "WandSparkles", title: "Creative Direction & Coordination", text: "Concept development, styling, production planning and on-site direction.", items: ["Concept development & styling", "Production planning", "On-site direction"] },
    ],
    approach: [
      { title: "Brief", text: "What the content needs to achieve, who it is for and where it will be used." },
      { title: "Concept", text: "Creative direction, styling and a production plan agreed before the shoot." },
      { title: "Produce", text: "Photography, filming and design delivered with on-site direction." },
      { title: "Deliver", text: "Edited, ready-to-publish assets for media, social, events and your website." },
    ],
    outcomes: ["Visuals that make PR stories stand out", "Consistent, on-brand assets across channels", "Ready-to-publish content for media and social"],
    faqs: [
      { q: "Can media production be combined with a PR campaign or event?", a: "Yes. Photography, video and design are planned alongside your PR, launch or event, so the same story carries through press, social and on-site branding." },
      { q: "Do you handle event branding as well as content?", a: "Yes. We coordinate media walls, backdrops, stage branding, signage, banners and event materials, as well as photography and video on the day." },
    ],
    metaTitle: "Media Production, Photography & Videography Dubai | ALISA PR",
    metaDescription:
      "Media production in Dubai: corporate and event photography, videography, Reels, design and graphics, event branding and creative direction for PR campaigns.",
    keywords: ["media production Dubai", "corporate photography Dubai", "videography Dubai", "event branding UAE", "creative direction Dubai"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const prServices = services.filter((s) => s.group === "pr");
export const growthServices = services.filter((s) => s.group === "growth");
export const serviceOptions = [...services.map((s) => s.short), "Not sure yet"];

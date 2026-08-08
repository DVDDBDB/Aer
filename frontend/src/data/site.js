// Central static data for Raybotix AER site.
// Editing this file updates the marketing content across the app.

export const COMPANY = {
    name: "Raybotix AER",
    tagline: "Ideas engineered into influence.",
    email: "info@raybotixdigital.com",
    phone: "+91-9909100788",
    phoneRaw: "919909100788",
    address:
        "Shivalik Business Centre, A/5, Rajpath Rangoli Rd, Bodakdev, Ahmedabad, Gujarat 380059",
    hours: "Mon – Sat · 10:00 – 19:00 IST",
    socials: {
        facebook: "https://facebook.com/raybotixaer",
        instagram: "https://instagram.com/raybotixaer",
        linkedin: "https://linkedin.com/company/raybotix-aer",
    },
};

export const WHATSAPP = (message) =>
    `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(message)}`;

export const SERVICES = [
    {
        slug: "seo",
        num: "01",
        title: "Search Engine Optimization",
        short: "SEO",
        summary:
            "Compound organic growth through technical audits, editorial content and authority link-building.",
        bullets: [
            "Technical & on-page audits",
            "Content clusters & topical maps",
            "Authority link acquisition",
            "Local & international SEO",
        ],
    },
    {
        slug: "ppc",
        num: "02",
        title: "Pay-Per-Click Advertising",
        short: "PPC",
        summary:
            "High-intent paid search and display campaigns engineered around ROAS, not vanity clicks.",
        bullets: [
            "Google & Bing Ads",
            "Landing page CRO",
            "Retargeting funnels",
            "Attribution modelling",
        ],
    },
    {
        slug: "social",
        num: "03",
        title: "Social Media Marketing",
        short: "Social",
        summary:
            "Editorial-grade social storytelling across Instagram, LinkedIn, YouTube and X.",
        bullets: [
            "Content calendars",
            "Community management",
            "Paid social",
            "Creator collaborations",
        ],
    },
    {
        slug: "content",
        num: "04",
        title: "Content Marketing",
        short: "Content",
        summary:
            "Long-form journalism, SEO articles, whitepapers and video scripts that build trust and rank.",
        bullets: [
            "Editorial strategy",
            "SEO articles",
            "Video & podcast scripts",
            "Thought leadership",
        ],
    },
    {
        slug: "email",
        num: "05",
        title: "Email Marketing",
        short: "Email",
        summary:
            "Behaviour-triggered lifecycle emails that convert first-time visitors into repeat revenue.",
        bullets: [
            "Lifecycle flows",
            "Newsletter design",
            "List segmentation",
            "Deliverability audits",
        ],
    },
    {
        slug: "web",
        num: "06",
        title: "Web Design & Development",
        short: "Web",
        summary:
            "Fast, editorial, conversion-optimized websites built on modern React & headless stacks.",
        bullets: [
            "Design systems",
            "React / Next.js builds",
            "Headless CMS",
            "Core Web Vitals",
        ],
    },
    {
        slug: "branding",
        num: "07",
        title: "Branding",
        short: "Branding",
        summary:
            "Identity, tone and visual systems that make ambitious brands unforgettable.",
        bullets: [
            "Brand strategy",
            "Logo & identity",
            "Visual systems",
            "Brand guidelines",
        ],
    },
    {
        slug: "ai",
        num: "08",
        title: "AI Automation",
        short: "AI",
        summary:
            "Custom AI agents and workflows that answer, qualify, write and act — 24/7.",
        bullets: [
            "AI chatbots & agents",
            "Content automation",
            "Lead qualification",
            "Voice & vision AI",
        ],
    },
    {
        slug: "marketing-automation",
        num: "09",
        title: "Marketing Automation",
        short: "Automation",
        summary:
            "End-to-end MarTech stacks — from CRM to attribution — that scale without more headcount.",
        bullets: [
            "CRM setup (HubSpot, Zoho)",
            "Workflow automation",
            "Lead scoring",
            "Reporting dashboards",
        ],
    },
];

export const STATS = [
    { value: "120+", label: "Brands Scaled" },
    { value: "3.4x", label: "Avg. ROAS Lift" },
    { value: "42M+", label: "Impressions Generated" },
    { value: "09", label: "Practice Areas" },
];

export const CASE_STUDIES = [
    {
        slug: "atelier-noir",
        client: "Atelier Noir",
        sector: "Luxury Retail",
        title: "From boutique to a national D2C icon.",
        result: "+312% organic revenue in 8 months",
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80&sat=-100",
        summary:
            "A full-funnel overhaul — from brand refresh to SEO, paid social and lifecycle emails.",
    },
    {
        slug: "verdant-labs",
        client: "Verdant Labs",
        sector: "SaaS · B2B",
        title: "Building a demand engine for a bootstrapped SaaS.",
        result: "0 → 2,400 MQLs / quarter",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80&sat=-100",
        summary:
            "SEO content clusters, LinkedIn thought leadership and AI-qualified inbound.",
    },
    {
        slug: "kanso-hospitality",
        client: "Kanso Hospitality",
        sector: "Hospitality",
        title: "Direct bookings, without paying OTAs a tax.",
        result: "-46% cost per booking",
        image:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80&sat=-100",
        summary:
            "Rebrand, meta search + Google Ads, and a Next.js booking site with 98 Lighthouse score.",
    },
    {
        slug: "north-forge",
        client: "North Forge",
        sector: "D2C · Consumer",
        title: "An AI concierge that closes at 3AM.",
        result: "+218% recovered checkouts",
        image:
            "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80&sat=-100",
        summary:
            "Custom AI agent + Klaviyo automation reclaimed abandoned revenue at scale.",
    },
    {
        slug: "helio-clinics",
        client: "Helio Clinics",
        sector: "Healthcare",
        title: "Local SEO domination across 14 clinics.",
        result: "#1 for 84 hyperlocal queries",
        image:
            "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1600&q=80&sat=-100",
        summary:
            "GMB overhaul, review engines and hyperlocal landing pages for every branch.",
    },
    {
        slug: "cinder-media",
        client: "Cinder Media",
        sector: "Media & Publishing",
        title: "Rebuilt a legacy publisher for the AI era.",
        result: "+540% newsletter subs",
        image:
            "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=1600&q=80&sat=-100",
        summary:
            "Editorial workflows, AI-assisted content ops and a Substack-grade email stack.",
    },
];

export const BLOG_POSTS = [
    {
        slug: "seo-in-the-age-of-ai-search",
        title: "SEO in the age of AI search: what still works in 2026.",
        excerpt:
            "Google's SGE, Perplexity and ChatGPT search have rewritten the rulebook. Here is what our team is actually doing to protect (and grow) organic traffic.",
        author: "Ray Mehta",
        date: "Nov 28, 2025",
        read: "9 min read",
        image:
            "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=1600&q=80&sat=-100",
        body: [
            "For fifteen years, SEO was a game of ten blue links. In 2026, the surface area has fractured — Google's AI Overviews, Perplexity, ChatGPT search, TikTok search, Reddit as a first-class citizen — and yet the fundamentals still matter more, not less.",
            "First, entity SEO is table stakes. If your brand is not a well-defined entity in the knowledge graph, generative engines will paraphrase your competitors when a prospect asks about your category. Fix your Wikidata, GMB, LinkedIn, and structured data — in that order.",
            "Second, editorial depth beats volume. We killed 40% of our clients' thin content in Q3 and their organic sessions went up. The AI models are quoting one strong article, not scanning ten mediocre ones.",
            "Finally, distribution matters. A great article that no one shares is a great article that no one ranks. Newsletters, podcasts, LinkedIn — the modern link-building is human.",
        ],
    },
    {
        slug: "the-anatomy-of-a-3x-roas-facebook-account",
        title: "The anatomy of a 3× ROAS Meta Ads account.",
        excerpt:
            "Reverse-engineering the exact account structure, creative testing framework and audience stack we use for D2C clients.",
        author: "Anaya Shah",
        date: "Nov 14, 2025",
        read: "7 min read",
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80&sat=-100",
        body: [
            "Meta Ads in 2026 rewards two things: creative volume and clean signal. Everything else — audiences, bid strategies, placements — has been eaten by Advantage+.",
            "We run three creative concepts per week, each with three hooks and two aspect ratios. That is eighteen assets — the minimum for the algorithm to find winners.",
            "On the account structure, one campaign per objective, one ad set with broad targeting, and one ad group per concept. Consolidation beats fragmentation now.",
        ],
    },
    {
        slug: "designing-a-brand-that-can-survive-tiktok",
        title: "Designing a brand that can survive TikTok.",
        excerpt:
            "Why editorial luxury identities are winning the attention war — and how to build one without looking like every other agency template.",
        author: "Karan Iyer",
        date: "Oct 30, 2025",
        read: "6 min read",
        image:
            "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80&sat=-100",
        body: [
            "Brand identities used to live on packaging and out-of-home billboards. Today they live on a 9:16 vertical screen, scrolled at 300 milliseconds per frame.",
            "That has one implication: your identity has to be legible at speed. Editorial serifs, high contrast, one bold color if any — this is not a trend, it is a survival trait.",
            "We build our identities in three layers: an anchor mark, a typographic system, and a motion vocabulary. Skip the third and your brand will feel dead the moment it lands on Reels.",
        ],
    },
    {
        slug: "ai-agents-are-your-new-junior-marketers",
        title: "AI agents are your new junior marketers.",
        excerpt:
            "How we deploy custom AI agents for our clients — from lead qualification to campaign copy — and what still needs a human.",
        author: "Ray Mehta",
        date: "Oct 12, 2025",
        read: "8 min read",
        image:
            "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80&sat=-100",
        body: [
            "Every client we onboarded in 2025 got at least one AI agent as part of the retainer. Some qualify leads. Some write ad copy variants. One writes weekly performance reports before the client's coffee is cold.",
            "The pattern is clear: agents are excellent at repeatable cognitive labour, mediocre at strategy, and dangerous when they are given brand voice without guardrails.",
            "Our rule of thumb — an agent replaces the cost of a mid-level executive but demands the supervision of a senior one. Budget accordingly.",
        ],
    },
];

export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
];

export const CLIENTS = [
    "Atelier Noir",
    "Verdant Labs",
    "Kanso",
    "North Forge",
    "Helio",
    "Cinder Media",
    "Halcyon",
    "Meridian",
    "Fable & Ink",
];

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tags: string[];
  summary: string;
  description: string;
  points: { title: string; body: string }[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "sap-customer-experience",
    number: "01",
    title: "SAP Customer Experience",
    shortTitle: "SAP CX",
    tags: ["CRM", "Commerce", "Marketing", "Service"],
    summary:
      "Integrate CRM solutions to enhance engagement, personalize interactions, and drive loyalty across marketing, sales, and service.",
    description:
      "SAP Customer Experience at MadLabs unifies marketing, sales, commerce, and service so every customer touchpoint feels intentional. We help you design journeys that convert attention into lasting loyalty.",
    points: [
      {
        title: "SAP Marketing Cloud",
        body: "Data-driven campaigns and personalized experiences across every channel.",
      },
      {
        title: "SAP Commerce Cloud",
        body: "Seamless multi-channel shopping experiences that scale with demand.",
      },
      {
        title: "SAP Sales & Service Cloud",
        body: "Equip teams to close deals faster and resolve issues with clarity.",
      },
      {
        title: "SAP Customer Data Cloud",
        body: "Trust-first identity, consent, and profile management.",
      },
    ],
    image: "/projects/sap-cx.jpg",
  },
  {
    slug: "web-development",
    number: "02",
    title: "Web Development",
    shortTitle: "Web",
    tags: ["Front-end", "Back-end", "Full-stack", "SEO"],
    summary:
      "Websites that captivate, connect, and convert — built for performance, security, and growth.",
    description:
      "Web development at MadLabs is about crafting digital experiences that narrate your brand with precision. Aesthetics meet functionality, and every click advances the journey.",
    points: [
      {
        title: "Tailored builds",
        body: "Brochure sites, e-commerce, and feature-rich web apps — designed around your brand.",
      },
      {
        title: "Responsive excellence",
        body: "Flawless reading and navigation from desktop to mobile.",
      },
      {
        title: "Speed & SEO",
        body: "Optimized delivery and search-ready structure from day one.",
      },
      {
        title: "Security & scale",
        body: "Hardened foundations ready to grow with new features and traffic.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "app-development",
    number: "03",
    title: "App Development",
    shortTitle: "Apps",
    tags: ["iOS", "Android", "Cross-platform", "UX"],
    summary:
      "Ideas brought to life with a seamless fusion of form and function — products ready to scale with your business.",
    description:
      "From native to cross-platform, we design and ship mobile experiences that feel effortless. Product thinking, polished UI, and reliable engineering in one delivery stream.",
    points: [
      {
        title: "Product discovery",
        body: "Clarify users, flows, and success metrics before a single sprint begins.",
      },
      {
        title: "Native & cross-platform",
        body: "iOS, Android, and hybrid stacks chosen for speed and longevity.",
      },
      {
        title: "UX that converts",
        body: "Interfaces that feel intuitive on first use and rewarding on the hundredth.",
      },
      {
        title: "Launch & iterate",
        body: "Release pipelines, analytics, and continuous improvement baked in.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "business-consultation",
    number: "04",
    title: "Business Consultation",
    shortTitle: "Consulting",
    tags: ["Strategy", "Operations", "Growth", "Transformation"],
    summary:
      "Calm, clear expertise for launches, transformations, and decisions that move the business forward.",
    description:
      "In a landscape that evolves faster than a playlist on shuffle, MadLabs helps you stay ahead with clarity and confidence — strategy grounded in systems thinking.",
    points: [
      {
        title: "Digital roadmap",
        body: "Prioritized initiatives tied to revenue, efficiency, and customer impact.",
      },
      {
        title: "Operating model",
        body: "People, process, and tooling aligned so change actually sticks.",
      },
      {
        title: "Vendor & stack advisory",
        body: "Choose platforms that fit today and won’t trap you tomorrow.",
      },
      {
        title: "Execution partner",
        body: "We don’t stop at slides — we help teams ship the plan.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "cybersecurity",
    number: "05",
    title: "Cybersecurity",
    shortTitle: "Security",
    tags: ["Protection", "Compliance", "Monitoring", "Response"],
    summary:
      "Safeguard digital assets with robust strategies and practical, modern defenses.",
    description:
      "Cybersecurity sits at the heart of our expertise. We harden environments, reduce risk, and help teams respond with confidence when it matters.",
    points: [
      {
        title: "Risk assessment",
        body: "Find the gaps before attackers do — with prioritized remediation.",
      },
      {
        title: "Hardening & updates",
        body: "Continuous patching, configuration, and access discipline.",
      },
      {
        title: "Compliance readiness",
        body: "Practical controls that satisfy auditors and protect customers.",
      },
      {
        title: "Incident readiness",
        body: "Playbooks and monitoring so response is measured, not chaotic.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "advertising",
    number: "06",
    title: "Advertising",
    shortTitle: "Ads",
    tags: ["Creative", "Media", "Campaigns", "Performance"],
    summary:
      "Storytelling where creativity meets commerce — campaigns designed to captivate and convert.",
    description:
      "Advertising at MadLabs blends craft and commerce. We shape messages that earn attention and turn that attention into measurable action.",
    points: [
      {
        title: "Campaign strategy",
        body: "Audience, offer, and channel choices grounded in business goals.",
      },
      {
        title: "Creative systems",
        body: "Assets that stay coherent across formats and markets.",
      },
      {
        title: "Media buying",
        body: "Spend allocated where signal is strongest.",
      },
      {
        title: "Performance loops",
        body: "Test, learn, and reallocate — continuously.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "digital-marketing",
    number: "07",
    title: "Digital Marketing",
    shortTitle: "Marketing",
    tags: ["SEO", "Content", "Social", "Analytics"],
    summary:
      "Navigate the digital landscape with precision and creativity — customized for measurable impact.",
    description:
      "We build marketing engines that compound: clear positioning, useful content, and channels that earn durable demand — not just short spikes.",
    points: [
      {
        title: "Search & discovery",
        body: "SEO and content that help the right people find you.",
      },
      {
        title: "Always-on funnels",
        body: "Nurture paths from awareness to retained customer.",
      },
      {
        title: "Social & community",
        body: "Presence that sounds like your brand, not a template.",
      },
      {
        title: "Measurement",
        body: "Dashboards that connect activity to outcomes you care about.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "brand-strategy",
    number: "08",
    title: "Brand Strategy",
    shortTitle: "Brand",
    tags: ["Identity", "Positioning", "Messaging", "Design"],
    summary:
      "Define unique identity, positioning, and messaging that build trust and long-term relationships.",
    description:
      "Brand strategy at MadLabs clarifies who you are, who you serve, and why it matters — then translates that clarity into consistent experience across every surface.",
    points: [
      {
        title: "Positioning",
        body: "Own a space competitors can’t casually copy.",
      },
      {
        title: "Messaging architecture",
        body: "Language that stays sharp from homepage to sales deck.",
      },
      {
        title: "Visual direction",
        body: "Systems that look premium and scale across teams.",
      },
      {
        title: "Rollout support",
        body: "Guidelines and assets so the brand actually ships.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1600&q=80",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

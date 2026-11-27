export interface ServiceItem {
  id: string;
  title: string;
  category: "Retail & Personal" | "Commercial & MSME" | "Institutional & Infrastructure";
  description: string;
  targetAudience: string;
  iconName: string;
  highlight: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: "Urban & Municipal" | "Industrial & Commercial" | "Architectural & Landscape";
  description: string;
  specs: string;
  applications: string;
  iconName: string;
}

export interface BusinessVenture {
  number: string;
  id: string;
  name: string;
  role: string;
  tagline: string;
  summary: string;
  vision: string;
  coreFocus: string[];
}

export interface LeadershipPillar {
  number: string;
  title: string;
  essence: string;
  elaboration: string;
  actionPoint: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Rahul Sharad Dhakne",
    monogram: "RSD",
    titles: [
      "Entrepreneur",
      "Founder",
      "Business Leader",
      "Institution Builder",
    ],
    tagline: "Building Businesses. Creating Opportunities. Shaping the Future.",
    motto: "Dream Big. Start Small. Think Long-Term. Execute Relentlessly.",
    executiveSummary:
      "I am Rahul Sharad Dhakne, an entrepreneur focused on building sustainable businesses, creating meaningful opportunities and establishing institutions that deliver long-term value. My entrepreneurial interests span financial services, business financing, LED manufacturing and infrastructure solutions.",
    location: "Chhatrapati Sambhajinagar, Maharashtra, India",
    education: {
      degree: "Bachelor of Business Administration (BBA) – Finance",
      institution: "MGM University",
      location: "Chhatrapati Sambhajinagar, Maharashtra",
      specialization: "Corporate Financial Management & Capital Allocation",
      description:
        "Rigorous academic training in financial governance, enterprise balance sheet structuring, capital budgeting, and risk mitigation — laying the analytical foundation for scaling sustainable institutions.",
    },
    aboutNarrative: [
      "I believe entrepreneurship is not just about starting businesses. It is about identifying opportunities, solving problems, building teams and creating something that delivers lasting value.",
      "My journey is driven by ambition, continuous learning, financial discipline and the determination to build businesses with a long-term perspective.",
      "Rooted in Maharashtra and expanding nationwide, my approach unites rigorous financial engineering with industrial manufacturing excellence.",
    ],
    stats: [
      { label: "Flagship Ventures", value: "2", sub: "Finance & Manufacturing" },
      { label: "Financing Verticals", value: "9+", sub: "MSME, Retail & Institutions" },
      { label: "Industrial LED Lines", value: "8+", sub: "Govt & Commercial Grade" },
      { label: "Core Location", value: "Maharashtra", sub: "Pan-India Expansion" },
    ],
  },

  shreyaFinance: {
    number: "01",
    id: "shreya-loans",
    name: "Shreya Loans & Finance",
    role: "Founder",
    tagline: "Fueling Ambition with Disciplined Capital & Trusted Advisory",
    summary:
      "A premier financial services venture focused on providing strategic financing assistance to individuals, entrepreneurs, MSMEs and established businesses.",
    vision:
      "To build a trusted financial services institution and become a preferred financing partner for entrepreneurs and businesses across India.",
    services: [
      {
        id: "personal-loans",
        title: "Personal Loans",
        category: "Retail & Personal",
        description: "Tailored unsecured personal liquidity for milestone family needs, emergency capital, or personal transitions with swift verification.",
        targetAudience: "Salaried & Self-Employed Individuals",
        iconName: "UserCheck",
        highlight: "Fast approval & flexible tenures",
      },
      {
        id: "business-loans",
        title: "Business Loans",
        category: "Commercial & MSME",
        description: "Uncapped working capital, balance sheet strengthening, and growth loans structured to help enterprises seize immediate market expansion.",
        targetAudience: "Growing Enterprises & Proprietors",
        iconName: "TrendingUp",
        highlight: "Structured cash-flow based financing",
      },
      {
        id: "home-loans",
        title: "Home Loans",
        category: "Retail & Personal",
        description: "Competitive long-tenure residential financing for purchasing, constructing, or renovating homes with transparent processing.",
        targetAudience: "Homebuyers & Real Estate Investors",
        iconName: "Home",
        highlight: "Long tenure & competitive interest rates",
      },
      {
        id: "lap",
        title: "Loans Against Property",
        category: "Commercial & MSME",
        description: "Unlock high-value liquidity by leveraging commercial or residential real estate assets while retaining complete property ownership.",
        targetAudience: "Property Owners & Business Promoters",
        iconName: "Building2",
        highlight: "High loan-to-value (LTV) unlocking",
      },
      {
        id: "car-loans",
        title: "Car Loans",
        category: "Retail & Personal",
        description: "Comprehensive vehicle financing programs covering both personal luxury vehicles and commercial transport fleet requirements.",
        targetAudience: "Individual Drivers & Corporate Fleets",
        iconName: "Car",
        highlight: "Up to 90%+ vehicle valuation coverage",
      },
      {
        id: "od-cc",
        title: "Overdraft & Cash Credit Facilities",
        category: "Commercial & MSME",
        description: "Revolving liquidity solutions (OD/CC) designed to smoothly navigate daily supplier payments, inventory cycles, and working capital gaps.",
        targetAudience: "Traders, Manufacturers & Service Firms",
        iconName: "WalletCards",
        highlight: "Interest only on utilized capital",
      },
      {
        id: "hospitality-funding",
        title: "Hotel, Resort & Restaurant Funding",
        category: "Institutional & Infrastructure",
        description: "Specialized hospitality capital programs engineered for hotel renovations, resort infrastructure expansion, and premier restaurant launches.",
        targetAudience: "Hoteliers & Hospitality Groups",
        iconName: "Coffee",
        highlight: "Tailored moratorium & project cashflows",
      },
      {
        id: "education-funding",
        title: "School & College Funding",
        category: "Institutional & Infrastructure",
        description: "Institutional infrastructure loans tailored for educational trusts, school expansions, university campuses, and smart-class facilities.",
        targetAudience: "Educational Trusts & Academies",
        iconName: "GraduationCap",
        highlight: "Long-term institutional project loans",
      },
      {
        id: "msme-finance",
        title: "MSME & Business Finance",
        category: "Commercial & MSME",
        description: "Government-aligned and bespoke financial assistance empowering micro, small, and medium enterprises to scale manufacturing and distribution.",
        targetAudience: "MSME Units, Exporters & Industrialists",
        iconName: "Briefcase",
        highlight: "Subsidies & institutional lending tie-ups",
      },
    ] as ServiceItem[],
  },

  lambodarLighting: {
    number: "02",
    id: "lambodar-lightcrafters",
    name: "Lambodar LightCrafters India",
    role: "Founder",
    tagline: "Engineering Precision LED Solutions for India's Infrastructure",
    summary:
      "A cutting-edge venture focused on LED lighting manufacturing, supply and infrastructure-oriented lighting solutions for smart cities, industries, and commercial architecture.",
    vision:
      "To establish a recognised Indian lighting brand through quality products, innovation, reliable execution and customer relationships.",
    products: [
      {
        id: "led-street",
        title: "LED Street Lights",
        category: "Urban & Municipal",
        description: "High-efficiency, weatherproof roadway luminaires engineered for municipal highways, expressways, and urban smart street networks.",
        specs: "30W - 250W | IP66 Certified | 140+ lm/W Efficiency",
        applications: "National Highways, Smart Municipal Roads, Industrial Corridors",
        iconName: "LampCeiling",
      },
      {
        id: "led-flood",
        title: "LED Flood Lights",
        category: "Industrial & Commercial",
        description: "High-intensity outdoor floodlighting systems delivering wide-beam uniform illumination for stadiums, transport terminals, and construction.",
        specs: "50W - 500W+ | Rugged Die-Cast Housing | Surge Protection",
        applications: "Sports Stadiums, Container Yards, High-Mast Towers",
        iconName: "Sun",
      },
      {
        id: "led-panel",
        title: "LED Panel Lights",
        category: "Architectural & Landscape",
        description: "Ultra-slim, flicker-free, glare-controlled edge-lit and back-lit LED panels designed for modern corporate workplaces and healthcare setups.",
        specs: "18W - 48W | Ultra-low UGR < 19 | High CRI > 85",
        applications: "Corporate Headquarters, IT Parks, Hospitals, Banks",
        iconName: "Square",
      },
      {
        id: "led-highbay",
        title: "LED High Bay Lights",
        category: "Industrial & Commercial",
        description: "Heavy-duty industrial bay lights engineered for extreme temperature resilience, warehouse racking illumination, and heavy fabrication shops.",
        specs: "80W - 200W | Superior Heat Dissipation | Long Lifespan",
        applications: "Warehouses, Logistics Hubs, Automobile Plants, Hangars",
        iconName: "Factory",
      },
      {
        id: "led-garden",
        title: "LED Garden Lights",
        category: "Architectural & Landscape",
        description: "Aesthetic bollards, pathway luminaires, and landscape accent lights combining architectural elegance with weatherproof durability.",
        specs: "Warm / Neutral CCT | Architectural Finish | Corrosion Proof",
        applications: "Public Parks, Luxury Resorts, Residential Townships",
        iconName: "Trees",
      },
      {
        id: "led-tube",
        title: "LED Tube Lights",
        category: "Industrial & Commercial",
        description: "Commercial and industrial grade retrofits offering high energy efficiency, robust driver safety, and consistent luminous output.",
        specs: "9W - 36W | Glass & Polycarbonate | Instant Start",
        applications: "Commercial Complexes, Parking Basements, Institutions",
        iconName: "SlidersHorizontal",
      },
      {
        id: "industrial-solutions",
        title: "Industrial & Commercial Solutions",
        category: "Industrial & Commercial",
        description: "Comprehensive photometric audit, customized lighting design, and tailored luminaire manufacturing for complex industrial plants.",
        specs: "Custom Photometric Planning | Energy Audit Compliance",
        applications: "Pharmaceutical Plants, Textile Mills, Chemical Units",
        iconName: "Cpu",
      },
      {
        id: "govt-institutional",
        title: "Government & Institutional Projects",
        category: "Urban & Municipal",
        description: "Turnkey project execution for state development authorities, municipal corporations, public works departments, and institutional campuses.",
        specs: "BIS Standard Compliant | Tender Specifications | Quality Assured",
        applications: "Smart Cities Mission, PWD Tenders, University Campuses",
        iconName: "ShieldCheck",
      },
    ] as ProductItem[],
  },

  businessInterests: [
    {
      id: "finance",
      number: "01",
      title: "Financial Services & Business Financing",
      description:
        "Structuring disciplined debt solutions, credit facilities, and structured business capital that empower entrepreneurs, MSMEs, and commercial projects to scale sustainably.",
      icon: "Coins",
      focusPoints: ["Working Capital Solutions", "Enterprise Debt Advisory", "Institutional Project Funding"],
    },
    {
      id: "manufacturing",
      number: "02",
      title: "LED Manufacturing & Infrastructure",
      description:
        "Building indigenous manufacturing capabilities for next-generation energy-efficient lighting systems driving India's infrastructure modernization.",
      icon: "Sparkles",
      focusPoints: ["Make in India Alignment", "Energy Efficiency Standards", "Heavy-Duty Industrial Fixtures"],
    },
    {
      id: "govt-projects",
      number: "03",
      title: "Government & Institutional Projects",
      description:
        "Executing public-sector and institutional contracts with high standards of compliance, quality adherence, and timely project handovers.",
      icon: "Landmark",
      focusPoints: ["Smart City Initiatives", "Municipal Street Lighting", "Public Infrastructure Upgrades"],
    },
    {
      id: "entrepreneurship",
      number: "04",
      title: "Entrepreneurship & Business Development",
      description:
        "Cultivating self-sustaining business units, mentoring budding entrepreneurs, and unlocking new market opportunities across Tier-2 and Tier-1 cities.",
      icon: "Rocket",
      focusPoints: ["Ecosystem Building", "New Market Penetration", "Venture Incubation"],
    },
    {
      id: "partnerships",
      number: "05",
      title: "Business Expansion & Strategic Partnerships",
      description:
        "Forging strategic alliances with capital partners, technology providers, and distribution networks to scale institutions across India.",
      icon: "Handshake",
      focusPoints: ["National Distribution Networks", "Co-Investment Alliances", "Cross-Industry Synergies"],
    },
  ],

  visionMission: {
    vision: {
      title: "My Vision",
      quote:
        "To build professionally managed business institutions with a strong presence across India, create meaningful employment opportunities, support entrepreneurs and contribute to India's business ecosystem.",
      highlights: [
        "Pan-India Institutional Footprint",
        "Large-Scale Employment Generation",
        "Empowerment of MSMEs & Startups",
        "Generational Socio-Economic Impact",
      ],
    },
    mission: {
      title: "My Mission",
      quote:
        "To identify meaningful opportunities, build capable teams, deliver dependable products and services, and create sustainable value through disciplined execution.",
      highlights: [
        "Disciplined Execution Over Speculation",
        "Uncompromising Product & Service Reliability",
        "Empowering High-Performance Leadership",
        "Creating Compounding Economic Value",
      ],
    },
  },

  leadershipPhilosophy: [
    {
      number: "01",
      title: "Build institutions, not just businesses.",
      essence: "Focus on systemic longevity over fleeting profits.",
      elaboration:
        "A business can be temporary; an institution endures across generations. We construct robust governance, enduring operating processes, and an organizational culture that thrives beyond any single individual.",
      actionPoint: "Institutional Governance & Standardized Systems",
    },
    {
      number: "02",
      title: "Focus on execution, not just ideas.",
      essence: "Execution is the true differentiator in enterprise.",
      elaboration:
        "Ideas are plentiful, but value is unlocked through relentless, disciplined implementation. We prioritize daily operational excellence, precise milestone tracking, and dependable delivery.",
      actionPoint: "Operational Rigor & High Output Velocity",
    },
    {
      number: "03",
      title: "Develop people and empower teams.",
      essence: "Great institutions are built by empowered minds.",
      elaboration:
        "True leadership lies in creating an environment where individuals grow into leaders. We delegate authority, nurture talent, foster accountability, and celebrate collective triumph.",
      actionPoint: "Talent Cultivation & Autonomous Accountability",
    },
    {
      number: "04",
      title: "Maintain integrity and professional relationships.",
      essence: "Reputation is the ultimate business capital.",
      elaboration:
        "Transparency, honesty, and honoring commitments are non-negotiable. We build relationships with clients, partners, and institutions based on unflinching trust and mutual respect.",
      actionPoint: "Ethical Transparency & Long-Term Trust",
    },
    {
      number: "05",
      title: "Think beyond short-term success.",
      essence: "Decisions made with a multi-decade horizon.",
      elaboration:
        "We reject shortcuts that jeopardize sustainability. Strategic patience, capital preservation, and resilient infrastructure take precedence over momentary gains.",
      actionPoint: "Long-Range Compounding & Capital Prudence",
    },
    {
      number: "06",
      title: "Create value that lasts for generations.",
      essence: "A legacy of meaningful socio-economic contribution.",
      elaboration:
        "Every venture must uplift its stakeholders — creating sustainable jobs, supporting local commerce, and contributing significantly to India's thriving economy.",
      actionPoint: "Generational Impact & Ecosystem Upliftment",
    },
  ] as LeadershipPillar[],

  contact: {
    heading: "Connect With Me",
    subheading:
      "I welcome meaningful business relationships, strategic partnerships, entrepreneurial discussions and opportunities for collaboration.",
    locationName: "Chhatrapati Sambhajinagar, Maharashtra, India",
    emailPlaceholder: "contact@rahuldhakne.com",
    phoneDisplay: "+91 93259 53398",
    phoneTel: "+919325953398",
    whatsappNumber: "919325953398",
    defaultWhatsappMessage:
      "Hello Rahul Sharad Dhakne, I would like to discuss a business inquiry.",
    officeHours: "Monday – Saturday: 9:30 AM – 7:00 PM IST",
    inquiryTypes: [
      "Financial Services & Loan Advisory",
      "LED Lighting & Infrastructure Project",
      "Strategic Partnership & Co-Venture",
      "Entrepreneurial Mentorship & Discussion",
      "General Institutional Query",
    ],
  },
};

/**
 * Builds a wa.me deep link targeting Rahul Sharad Dhakne's official WhatsApp desk.
 */
export function buildWhatsAppUrl(
  message: string = PORTFOLIO_DATA.contact.defaultWhatsappMessage
): string {
  return `https://wa.me/${PORTFOLIO_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

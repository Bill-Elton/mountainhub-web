// Programme detail pages. Text taken word for word from mountainhub.africa/programmes/<slug>.
export type Programme = {
  slug: string;
  title: string;
  status: "Open" | "Closed";
  intro: string;
  lang?: string;
  image: string;
  imageAlt: string;
  facts: [string, string][];
  whoFor?: string;
  whatYouGet?: string[];
  howItRuns?: [string, string, string][];
  deliveryPartners?: [string, string][];
  fundingPartners?: [string, string][];
  nextIntake: string;
  closes?: string;
};

const L = {
  undp: ["UNDP", "logo-undp.svg"] as [string, string],
  mtn: ["MTN Cameroon", "logo-mtn.svg"] as [string, string],
  giz: ["GIZ", "logo-giz.png"] as [string, string],
  aims: ["AIMS Cameroon", "logo-aims.png"] as [string, string],
  enovation: ["Enovation Factory", "logo-enovation.png"] as [string, string],
  google: ["Google for Startups", "logo-google.png"] as [string, string],
};

export const PROGRAMMES: Programme[] = [
  {
    slug: "mhtech-internship", title: "MHTech Internship", status: "Open",
    intro: "The MHTECHIN internship program is a 3-to-6-month structured training and live-project opportunity designed to bridge academic study with real-world software engineering and IT consulting. Interns work alongside experienced teams on business applications, cloud infrastructure, and digital transformation projects.",
    image: "west-tables.jpg", imageAlt: "Participants seated around tables with laptops during a session",
    facts: [["Duration", "3-6 Months"], ["Cost", "Free"], ["Who it is for", "Students"], ["Next intake", "15 November 2026"], ["Delivery partner", "MHTech"], ["Applications close", "29 November 2026"]],
    nextIntake: "15 November 2026", closes: "29 November 2026",
  },
  {
    slug: "design-bootcamp", title: "Design Bootcamp", status: "Open", lang: "fr",
    intro: "Le programme de stage MHTECHIN est une opportunité structurée de formation et de projets concrets d'une durée de 3 à 6 mois, conçue pour faire le pont entre les études académiques et le monde réel du génie logiciel et du conseil en informatique. Les stagiaires travaillent aux côtés d'équipes expérimentées sur des applications d'entreprise, des infrastructures cloud et des projets de transformation numérique.",
    image: "talent.jpg", imageAlt: "Four participants working together over a table during a group exercise",
    facts: [["Duration", "3 Days"], ["Cost", "Free"], ["Who it is for", "Students"], ["Next intake", "1 December 2026"], ["Delivery partner", "Mountain Hub"], ["Applications close", "30 December 2026"]],
    fundingPartners: [L.undp, L.mtn],
    nextIntake: "1 December 2026", closes: "30 December 2026",
  },
  {
    slug: "greensmeapplication", title: "Call for Applications IYBA WE4A", status: "Open",
    intro: "Key Areas: Sustainable Agriculture & Agro-Processing – Renewable Energy – Circular Economy & Waste Management (incl. Biomass) – Eco-Construction – Blue Economy & Aquaculture – Eco-Transport & Logistics – Eco-Tourism",
    image: "far-north-team.jpg", imageAlt: "Five participants standing together in front of a partner wall",
    facts: [["Duration", "72 Hours"], ["Cost", "Free"], ["Who it is for", "Women in Green Business"], ["Next intake", "16 November 2026"], ["Delivery partner", "Mountain Hub"], ["Applications close", "26 November 2026"]],
    whoFor: "No criteria",
    fundingPartners: [L.giz],
    nextIntake: "16 November 2026", closes: "26 November 2026",
  },
  {
    slug: "national-innovation-bootcamp", title: "National Innovation Bootcamp", status: "Open",
    intro: "The 150 strongest innovators from the ten regional bootcamps, brought to Yaoundé with costs covered and briefed to close deals at the summit.",
    image: "summit-hall.jpg", imageAlt: "The main hall of the Cameroon International Tech Summit in Yaoundé",
    facts: [["Duration", "three months"], ["Format", "In person, Yaoundé"], ["Cost", "Free. Travel and accommodation covered"], ["Who it is for", "Regional bootcamp graduates"], ["Next intake", "1 January 2027"], ["Delivery partner", "Cameroon International Tech Summit"], ["Applications close", "3 March 2027"]],
    whatYouGet: [
      "A place at the national bootcamp in Yaoundé, with travel and accommodation covered.",
      "A brief to close deals on the summit floor, not to pitch. You arrive with something to sell.",
      "Automatic entry to the CITS Incubator alongside the other 149.",
      "Access to around 200 exhibitors and the institutional partners in the room, which in 2026 included UNDP, the American Embassy and all UN agencies in Cameroon.",
    ],
    whoFor: "Innovators who have completed a Mountain Hub regional innovation bootcamp in any of the ten regions, in the current cycle. Selection is on the strength of what you are building, not on where you are from. We work in French and English. [Confirm the age range and any stage requirement.]",
    howItRuns: [
      ["Phase one", "Regional bootcamps", "An innovation bootcamp runs in every one of the ten regions. Across the most recent cycle, 1,008 innovators were trained this way, which is where the national cohort is drawn from."],
      ["Phase two", "Selection", "The strongest 150 are selected across all ten regions and brought to Yaoundé with travel and accommodation covered."],
      ["Phase three", "The national bootcamp", "Intensive work in Yaoundé, briefed to close deals rather than to pitch. The cohort arrives with something to sell and leaves having tried to sell it."],
      ["Phase four", "The summit floor", "The cohort works the Cameroon International Tech Summit alongside around 200 exhibitors, institutional partners and, in 2026, UNDP as Official Sponsor."],
      ["Phase five", "The CITS Incubator", "All 150 enter the CITS Incubator. Three winners were accompanied to the German African Business Summit in Ghana."],
    ],
    deliveryPartners: [L.mtn, L.aims],
    fundingPartners: [L.undp, L.giz, L.enovation, L.google],
    nextIntake: "1 January 2027", closes: "3 March 2027",
  },
  {
    slug: "aims-commercialization-lab", title: "AIMS Commercialization Lab", status: "Closed",
    intro: "Mathematical modeling to product incubator. Turn computational research into software companies ready for seed investment.",
    image: "summit-room.jpg", imageAlt: "Young professionals in a session in a conference room at the Cameroon International Tech Summit in Yaoundé.",
    facts: [["Next intake", "10 June 2026"]],
    nextIntake: "10 June 2026",
  },
  {
    slug: "mtn-startup-studio-cohort-04", title: "MTN Startup Studio Cohort 04", status: "Closed",
    intro: "Corporate co-venture acceleration for fintech, logistics, and telecom-adjacent founders with live enterprise API access.",
    image: "far-north-lunch.jpg", imageAlt: "Participants and facilitators talking around a table",
    facts: [["Next intake", "1 June 2026"]],
    nextIntake: "1 June 2026",
  },
  {
    slug: "tech-acceleration-fellowship-2026", title: "Tech Acceleration Fellowship 2026", status: "Closed",
    intro: "Full-time 6-month immersive engineering residency. 100% sponsored. Intensive bilingual coursework with direct international placement.",
    image: "home-about.jpg", imageAlt: "A participant speaking with a microphone while others work at laptops",
    facts: [["Next intake", "15 May 2026"]],
    nextIntake: "15 May 2026",
  },
];

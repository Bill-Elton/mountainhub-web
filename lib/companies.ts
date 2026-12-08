// Portfolio companies. Text taken word for word from mountainhub.africa/portfolio and each company page.
export type Company = {
  slug: string;
  name: string;
  sector: string;
  region: string;
  year: string;
  stage: string;
  text: string;
  status?: "Acquired" | "Closed";
  website?: string;
  /** Profile has the full traction table and the narrative placeholders on the live site. */
  full?: boolean;
};

export const COMPANIES: Company[] = [
  { slug: "afridex", name: "Afridex", sector: "Supply chain", region: "South", year: "2023", stage: "Building", text: "Standardized timber and cocoa traceability paperwork digitization connecting port customs brokers in Kribi." },
  { slug: "bridges", name: "Bridges", sector: "Fintech", region: "South-West", year: "2021", stage: "Trading", full: true, text: "Cross-border trade credit verification protocol enabling informal exporters to finance wholesale coffee shipments." },
  { slug: "healthpoint", name: "HealthPoint", sector: "Healthtech", region: "North-West", year: "2022", stage: "Trading", text: "SMS and USSD prescription verification connecting community pharmacies in Bamenda with verified pharmaceutical distributors." },
  { slug: "injira", name: "Injira", sector: "Logistics and mobility", region: "Littoral", year: "2022", stage: "Trading", full: true, text: "On-demand freight dispatch aggregating intercity truck cargo between Douala port and inland supply depots." },
  { slug: "inreach", name: "Inreach", sector: "Edtech", region: "Centre", year: "2023", stage: "Building", full: true, text: "Localized school management and fee remittance platform serving secondary institutions in Yaoundé and surrounding districts." },
  { slug: "kolopay", name: "KoloPay", sector: "Fintech", region: "West", year: "2023", stage: "Building", text: "Micro-savings and community rotary finance digitizer for traditional tontine groups across Douala and Bafoussam." },
  { slug: "kwismo", name: "Kwismo", sector: "E-commerce", region: "Centre", year: "2022", stage: "Trading", full: true, text: "Social commerce enablement suite providing storefront catalogs, WhatsApp automated inventory, and local rider dispatch." },
  { slug: "ndemri", name: "Ndemri", sector: "Agritech", region: "West", year: "2023", stage: "Trading", full: true, text: "Automated cold-chain monitoring sensors and warehouse booking for perishable produce in the Western Highlands." },
  { slug: "paylink-cm", name: "PayLink CM", sector: "Fintech", region: "Littoral", year: "2020", stage: "Trading", status: "Acquired", text: "API gateway for point-of-sale utility bills in Douala. Successfully acquired by a regional banking consortium in Q3 2023." },
  { slug: "ubuntu-x", name: "Ubuntu-X", sector: "Cloud and tooling", region: "South-West", year: "2022", stage: "Trading", full: true, website: "https://ubuntu-x.com", text: "Decentralized software tooling and talent cloud matching Cameroon's best engineers with European scaleups." },
  { slug: "zoradeliver", name: "ZoraDeliver", sector: "Logistics and mobility", region: "South-West", year: "2021", stage: "Trading", status: "Closed", text: "Last-mile grocery delivery in Buea. Ceased operations in late 2022 following margin compression and high cold-storage fuel overheads." },
];

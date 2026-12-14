export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  highlights: string[];
  keyFeatures: string[];
  scopeCoverage: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "air-freight",
    title: "Air Freight Forwarding",
    shortDescription: "Time-critical and scheduled international air cargo solutions connecting Hong Kong & China to major global airports.",
    fullDescription: "DAC Pacific Limited delivers fast, dependable air freight forwarding services engineered for high-value and urgent cargo. Operating out of Hong Kong International Airport (HKG) and major Greater Bay Area airports, we manage consolidations, direct airline charters, priority space allocation, and door-to-door transit for garments, electronics, pharmaceuticals, and general commercial freight.",
    icon: "Plane",
    image: "/images/armach/air-freight-banner.jpg",
    highlights: [
      "Direct carrier contracts with leading airlines",
      "Priority space allocations during peak export seasons",
      "Express consolidation and direct master AWB options",
      "Real-time dispatch coordination from Hong Kong & China airports",
    ],
    keyFeatures: [
      "Airport to Airport and Door to Door delivery",
      "Full and Part Air Cargo Chartering",
      "Hazardous Materials and Dangerous Goods handling",
      "Temperature-sensitive cold chain logistics",
      "Consolidation services for smaller consignments",
      "Full export documentation and consular legalization",
    ],
    scopeCoverage: [
      "North America East and West Coast Hubs",
      "European Union Central Gateways (FRA, AMS, LHR)",
      "Middle East Transshipment Hubs (DXB, DOH)",
      "Asia Pacific and Far East trade lanes",
    ],
  },
  {
    id: "ocean-freight",
    title: "Ocean Freight (FCL / LCL)",
    shortDescription: "Cost-effective containerized ocean logistics connecting Hong Kong, Shenzhen, and Guangdong ports to international shipping lanes.",
    fullDescription: "Our ocean freight solutions offer complete flexibility for full container load (FCL) and less than container load (LCL) consignments. Backed by volume agreements with global container liners, DAC Pacific Limited provides stable sailing schedules, competitive freight rates, and seamless feeder connections across Hong Kong, Shenzhen, and Guangdong ports.",
    icon: "Ship",
    image: "/images/armach/ocean-banner.jpg",
    highlights: [
      "Reliable vessel connectivity from Hong Kong, Shenzhen & Guangdong ports",
      "Dedicated LCL consolidation box programs",
      "Standard 20ft, 40ft, 40ft HC, and special equipment",
      "Port-to-port and multimodal door delivery",
    ],
    keyFeatures: [
      "Full Container Load (FCL) operations",
      "Less than Container Load (LCL) groupage services",
      "Reefer container logistics for temperature-controlled goods",
      "Out of Gauge (OOG) and breakbulk project cargo",
      "Buyer consolidation and multi-vendor sorting",
      "Bill of Lading issuance and bank documentation support",
    ],
    scopeCoverage: [
      "Transpacific lanes to United States and Canada",
      "Direct services to Northern Europe and Mediterranean",
      "Intra-Asia and Southeast Asia regional routes",
      "Latin America and Africa transshipment lanes",
    ],
  },
  {
    id: "customs-brokerage",
    title: "Customs Brokerage & Clearance",
    shortDescription: "Expert regulatory compliance, tariff classification, and speedy customs clearance across Hong Kong and China ports.",
    fullDescription: "Navigating Hong Kong and cross-border China customs regulations requires deep institutional knowledge and rigorous compliance standards. Our licensed customs brokerage specialists handle clearance procedures at Hong Kong International Airport (HKG), Kwai Tsing Container Terminals, Shenzhen Ports, and Guangdong Ports, ensuring accurate HS code classification and timely release of export and import cargo.",
    icon: "FileCheck",
    image: "/images/armach/container-banner.jpg",
    highlights: [
      "Licensed customs clearance across Hong Kong & China customs houses",
      "Zero-delay documentation filing and assessment",
      "Specialized expertise in Ready-Made Garment (RMG) & commercial cargo",
      "Full compliance with Hong Kong C&ED and China Customs rules",
    ],
    keyFeatures: [
      "Import and Export declaration filing (TDEC & China Customs)",
      "Harmonized System (HS) code classification guidance",
      "Duty and tax payment facilitation",
      "Bonded warehouse and cross-border CFS clearance",
      "Temporary import/export and ATA Carnet processing",
      "Certificate of Origin, inspection, and regulatory permit coordination",
    ],
    scopeCoverage: [
      "Hong Kong International Airport (HKG) Cargo Terminals",
      "Kwai Tsing Container Terminals, Hong Kong",
      "Shenzhen Ports (Yantian, Shekou, Chiwan)",
      "Guangdong & Guangzhou Ports (Nansha, Huangpu)",
    ],
  },
  {
    id: "warehousing-inland",
    title: "Warehousing & Inland Transport",
    shortDescription: "Secure container storage, cross-docking, and dedicated cross-border trucking across Hong Kong, Shenzhen, and Guangdong.",
    fullDescription: "DAC Pacific Limited bridges factory floors and transit gateways with modern warehousing facilities and cross-border transport fleets. From bonded container freight stations (CFS) to GPS-monitored trailer fleets, we manage cargo storage, sorting, palletization, and inland transit between Kowloon Bay, Kwai Chung, Shenzhen, and Guangdong industrial corridors.",
    icon: "Warehouse",
    image: "/images/armach/warehousing-banner.jpg",
    highlights: [
      "Dedicated and shared warehousing with 24/7 security",
      "GPS-tracked container trailers and cross-border vans",
      "Strategic proximity to Hong Kong & Greater Bay Area ports",
      "Rapid loading, offloading, and container stuffing",
    ],
    keyFeatures: [
      "Short-term buffer storage and long-term warehousing",
      "Container Freight Station (CFS) stuffing and de-stuffing",
      "Cargo palletization, shrink-wrapping, and labeling",
      "Fleet of prime movers, 20ft/40ft trailers, and bonded trucks",
      "Cross-border Hong Kong-Mainland China shuttle coordination",
      "Inventory management and pick-and-pack dispatch",
    ],
    scopeCoverage: [
      "Kowloon Bay, Kwai Chung, and New Territories logistics hubs",
      "Hong Kong to Shenzhen & Guangdong cross-border corridors",
      "Bonded Container Freight Station (CFS) shuttle services",
      "Factory pick-up and direct airport/seaport transfer",
    ],
  },
];

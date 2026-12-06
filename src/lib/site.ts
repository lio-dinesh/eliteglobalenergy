/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to update the website.
 *  Content taken from the previous site, eliteglobalenergy.in
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Elite Global Energy",
  legalName: "Elite Global Energy Private Limited",
  tagline: "Powering a Sustainable Future for All",
  description:
    "Pioneering sustainable transformations through next-generation renewable energy solutions — utility-scale solar, rooftop solar, EPC, storage and advisory across India.",
  email: "info@eliteglobalenergy.in",
  businessEmail: "business@eliteglobalenergy.in",
  projectsEmail: "projects@eliteglobalenergy.in",
  phone: "+91 72000 89522",
  phoneHref: "+917200089522",
  /** WhatsApp floating button — number in international format (digits only) and the pre-filled message */
  whatsapp: {
    number: "917200089522",
    message:
      "Hello Elite Global Energy! I'm interested in your solar & renewable energy services. Could you please share more details?",
  },
  headOffice: "No. 158, Gulecha Towers, 2nd Floor, Arcot Road, Opp. Vijaya Forum Mall, Vadapalani, Chennai – 600026",
  siteOffice:
    "SF. No. 266/24 (Eastern Part), Ramakrishna Street, Mannivakkam, Vandalur, Chennai – 600040, Tamil Nadu, India",
  currency: "₹",
  locale: "en-IN",
  social: {
    instagram: "https://www.instagram.com/eliteglobalenergy/",
    facebook: "https://www.facebook.com/profile.php?id=61595665837087",
  },
};

/** Team members. Add `photo: "/team/<file>.jpg"` (a square image in public/team/) to show a portrait instead of initials. */
export const leadership: { name: string; credentials: string; role: string; phone: string; photo?: string }[] = [
  { name: "Dr. S.D. Sabariraja", credentials: "MBA, LLB", role: "Managing Director", phone: "+91 72000 89522", photo: "/team/sabariraja.jpg" },
  { name: "G. Lakshmi", credentials: "BBA", role: "Director", phone: "+91 87544 39841" },
  { name: "P. Tamil Maran", credentials: "B.Tech., GME", role: "Chief Executive Officer", phone: "+91 73975 17713" },
];

/** Free-to-use stock media (Unsplash photos, Pexels videos). Swap for your own project photos any time. */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const media = {
  // Home hero background — served locally from public/videos/
  heroVideo: "/videos/hero-solar.mp4",
  field: u("photo-1509391366360-2e959784a276"),
  blueSky: u("photo-1508514177221-188b1cf16e9d"),
  closeUp: u("photo-1558449028-b53a39d100fc"),
  roof: u("photo-1658298775754-5839ffd434cc"),
  house: u("photo-1655300256335-beef51a914fe"),
  installer: u("photo-1624397640148-949b1732bb0a"),
  worker: u("photo-1668097613572-40b7c11c8727"),
  engineer: u("photo-1648135327756-b606e2eb8caa"),
  aerial: u("photo-1497435334941-8c899ee9e8e9"),
  farm: u("photo-1629726797843-618688139f5a"),
  building: u("photo-1764885518069-84608997f900"),
  rainbow: u("photo-1761472823286-9f6093ed6663"),
  wind: u("photo-1548337138-e87d889cc369"),
  battery: u("photo-1592318348310-f31b61a931c8"),
  rooftopMan: u("photo-1660330589257-813305a4a383"),
  boards: u("photo-1521618755572-156ae0cdd74d"),
  cloudyRows: u("photo-1768839722298-0491a671634d"),
  panelSky: u("photo-1679046410011-b6bf7ce71f22"),
  bw: u("photo-1613665813446-82a78c468a1d"),
  windFarm: u("photo-1508791290064-c27cc1ef7a9a"),
  // Inner-page banners
  heroProjects: u("photo-1641959166358-6d08825fb88f"), // aerial of a large solar power plant
  heroAbout: u("photo-1660330589243-4c640d878052"), // team installing panels on a roof
  heroServices: u("photo-1559302504-64aae6ca6b6d"), // technicians wiring solar panels
  heroContact: u("photo-1463173904305-ba479d2123b7"), // solar panel at sunset
  // Why Choose Us — client and engineer reviewing plans at a solar plant (Pexels, free to use)
  happyClient: "https://images.pexels.com/photos/4254166/pexels-photo-4254166.jpeg?auto=compress&cs=tinysrgb",
};

export type ServiceIcon =
  | "zap"
  | "factory"
  | "house"
  | "sun"
  | "utility-pole"
  | "users"
  | "hard-hat"
  | "package"
  | "droplets"
  | "wind"
  | "battery"
  | "wrench"
  | "lightbulb"
  | "clipboard"
  | "rupee";

export type Service = {
  slug: string;
  category: string;
  title: string;
  icon: ServiceIcon;
  image: string;
  excerpt: string;
  features: string[];
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "utility-scale-solar",
    category: "Electricity",
    title: "Utility Scale Solar Power Plants",
    icon: "zap",
    image: u("photo-1723133371535-1412bc2e412e"),
    excerpt:
      "High-efficiency infrastructure designed for massive energy output, providing sustainable power for grid-level distribution and long-term grid stability.",
    features: ["MW-scale plant design", "Grid connectivity & approvals", "Maximum long-term yield"],
    featured: true,
  },
  {
    slug: "commercial-industrial-rooftop",
    category: "Commercial",
    title: "Commercial & Industrial Rooftop Solar",
    icon: "factory",
    image: u("photo-1694327671725-e2a81cda3436"),
    excerpt:
      "Strategic solar designs to power your business operations, significantly lowering operational costs and carbon emissions.",
    features: ["Rooftop & ground-mounted PV", "Reduced electricity costs", "Sustainability goals met"],
    featured: true,
  },
  {
    slug: "residential-rooftop",
    category: "Residential",
    title: "Residential Rooftop Solar",
    icon: "house",
    image: u("photo-1637417494521-78b4d1d33029"),
    excerpt:
      "Clean, reliable and cost-effective home solar systems designed to reduce household energy bills and carbon footprint.",
    features: ["Designed for modern homes", "Lower monthly bills", "Reliable clean power"],
    featured: true,
  },
  {
    slug: "ground-mounted",
    category: "Solar",
    title: "Ground Mounted Solar Projects",
    icon: "sun",
    image: u("photo-1589201529153-5297335c1684"),
    excerpt:
      "Robust land-based installations engineered for optimal tilt, maximum sun-tracking capability and high generation yield.",
    features: ["Optimal tilt engineering", "Sun-tracking options", "High generation yield"],
  },
  {
    slug: "open-access",
    category: "Solar",
    title: "Open Access Solar Projects",
    icon: "utility-pole",
    image: u("photo-1473341304170-971dccb5ac1e"),
    excerpt:
      "Procure green power directly from off-site solar parks via transmission grids for long-term savings and corporate sustainability.",
    features: ["Off-site solar parks", "Long-term energy savings", "Corporate green power"],
    featured: true,
  },
  {
    slug: "group-captive",
    category: "Solar",
    title: "Group Captive Solar Projects",
    icon: "users",
    image: u("photo-1502637098811-fa9526d2b659"),
    excerpt:
      "Collaborative captive setups allowing multiple industrial consumers to co-own and benefit from shared renewable generation.",
    features: ["Shared ownership model", "Multiple industrial consumers", "Shared renewable power"],
  },
  {
    slug: "solar-epc",
    category: "EPC",
    title: "Solar EPC Solutions",
    icon: "hard-hat",
    image: u("photo-1719848576338-9516ba7ccd8b"),
    excerpt:
      "End-to-end Engineering, Procurement and Construction ensuring seamless project execution from concept to commissioning.",
    features: ["Engineering & design", "Installation & commissioning", "Project management"],
    featured: true,
  },
  {
    slug: "equipment-procurement",
    category: "Procurement",
    title: "Solar Equipment Procurement",
    icon: "package",
    image: u("photo-1776938437751-33111079b460"),
    excerpt:
      "Global sourcing of top-tier solar modules, high-performance inverters, mounting structures and balance-of-system components.",
    features: ["Top-tier modules", "High-performance inverters", "Mounting & BOS components"],
  },
  {
    slug: "solar-water-pump",
    category: "Agriculture",
    title: "Solar Water Pump Solutions",
    icon: "droplets",
    image: u("photo-1692369584496-3216a88f94c1"),
    excerpt:
      "Reliable, grid-independent solar pumping systems optimised for agricultural irrigation and remote community water supply.",
    features: ["Grid-independent", "Agricultural irrigation", "Remote water supply"],
  },
  {
    slug: "wind-energy-consultancy",
    category: "Wind",
    title: "Wind Energy Consultancy",
    icon: "wind",
    image: u("photo-1779185249245-b1e518a6f7fc"),
    excerpt:
      "Expert wind resource assessment, site evaluation and strategic advisory to maximise output for utility wind farm initiatives.",
    features: ["Wind resource assessment", "Site evaluation", "Strategic advisory"],
  },
  {
    slug: "bess",
    category: "Storage",
    title: "Battery Energy Storage Systems (BESS)",
    icon: "battery",
    image: u("photo-1780445392417-68b9dccc45f2"),
    excerpt:
      "Modern storage solutions that ensure 24/7 energy availability, backup during outages and grid stability for projects of any scale.",
    features: ["24/7 energy availability", "Peak-cost reduction", "Backup power"],
    featured: true,
  },
  {
    slug: "operations-maintenance",
    category: "O&M",
    title: "Operations & Maintenance (O&M)",
    icon: "wrench",
    image: u("photo-1754619880959-2b0528375883"),
    excerpt:
      "Comprehensive plant monitoring, preventive maintenance and rapid technical intervention to safeguard peak performance and asset life.",
    features: ["Plant monitoring", "Preventive maintenance", "Rapid technical response"],
    featured: true,
  },
  {
    slug: "renewable-consultancy",
    category: "Advisory",
    title: "Renewable Energy Consultancy",
    icon: "lightbulb",
    image: u("photo-1581094488379-6a10d04c0f04"),
    excerpt:
      "Specialised advisory guiding businesses through energy transitions, regulatory landscapes and decarbonisation roadmaps.",
    features: ["Energy transition planning", "Regulatory guidance", "Decarbonisation roadmaps"],
  },
  {
    slug: "feasibility-advisory",
    category: "Advisory",
    title: "Project Feasibility & Technical Advisory",
    icon: "clipboard",
    image: u("photo-1628158088791-89567a8e84ec"),
    excerpt:
      "In-depth site analytics, yield modelling and technical due diligence to confirm project viability before capital investment.",
    features: ["Site analytics", "Yield modelling", "Technical due diligence"],
  },
  {
    slug: "project-finance",
    category: "Finance",
    title: "Project Finance & Investment Support",
    icon: "rupee",
    image: u("photo-1707761918029-1295034aa31e"),
    excerpt:
      "Financial structuring, lender engagement and capital advisory to facilitate smooth funding for green energy infrastructure.",
    features: ["Financial structuring", "Lender engagement", "Capital advisory"],
  },
];

export const process = [
  {
    title: "Consultation & Feasibility",
    text: "We study your site, energy demand and goals, then confirm technical and financial viability.",
    image: u("photo-1581094488379-6a10d04c0f04"), // engineers reviewing site plans
  },
  {
    title: "Engineering & Procurement",
    text: "Our engineers design the system and source top-tier modules, inverters and components.",
    image: u("photo-1648135327756-b606e2eb8caa"), // engineer's hard hat on new solar modules
  },
  {
    title: "Installation & Commissioning",
    text: "We build, test and commission your plant — then keep it at peak performance with O&M.",
    image: u("photo-1719848576338-9516ba7ccd8b"), // installer fitting solar panels
  },
];

export const stats = [
  { value: 4000, suffix: "+", label: "Happy Customers", icon: "smile" as const, image: "https://images.unsplash.com/photo-1757744705465-ea08b0ddc38a?fit=crop&crop=faces&ar=1:1" },
  { value: 99, suffix: "%", label: "Customer Satisfaction", icon: "award" as const, image: "https://images.unsplash.com/photo-1758600587880-1d11b8a08b6c?fit=crop&crop=faces&ar=1:1" },
  { value: 15, suffix: "+", label: "Renewable Energy Services", icon: "solar-panel" as const, image: "https://images.unsplash.com/photo-1614366502473-e54666693b44?fit=crop&crop=faces&ar=1:1" },
];

export const strengths = [
  { title: "Utility-Scale Expertise", text: "Grid-level plants engineered for output and stability." },
  { title: "Open Access & Group Captive", text: "Off-site green power for industrial consumers." },
  { title: "End-to-End EPC", text: "One partner from engineering to commissioning." },
  { title: "Storage & O&M", text: "BESS and maintenance for 24/7 reliability." },
];

export const features = [
  {
    title: "End-to-End Execution",
    text: "Engineering, procurement, construction and commissioning — handled by one accountable team.",
    icon: "zap" as const,
    image: u("photo-1705579603327-a2ac14ec2f3f"),
    hideIcon: true,
  },
  {
    title: "Engineering Excellence",
    text: "World-class engineering and yield modelling behind every project we deliver.",
    icon: "shield" as const,
    image: u("photo-1726221062299-88f27b653c59"),
    hideIcon: true,
  },
  {
    title: "Top-Tier Equipment",
    text: "Globally sourced modules, inverters and balance-of-system components.",
    icon: "award" as const,
    image: u("photo-1780445392484-38a4852a1fd8"),
    hideIcon: true,
  },
  {
    title: "Ongoing Support",
    text: "Monitoring, preventive maintenance and rapid technical intervention after handover.",
    icon: "headset" as const,
    image: u("photo-1766066014237-00645c74e9c6"),
    hideIcon: true,
  },
];

export const values = [
  "We are committed to creating sustainable solutions that foster growth and innovation in the community.",
  "Dedicated to excellence, our team thrives on collaboration and creativity.",
  "Empowering individuals through education and resources leads to lasting change.",
  "Passionate about social responsibility, we aim to give back to the communities we serve.",
];

export const projects = [
  {
    category: "Residential",
    title: "Community Solar for Affordable Housing",
    text: "A community solar programme for a 200-unit housing complex, expanding clean energy access for underserved residents and lowering their energy costs.",
    image: media.rainbow,
    highlights: [
      { value: "250 kW", label: "Community solar system" },
      { value: "200", label: "Housing units served" },
    ],
  },
  {
    category: "Healthcare",
    title: "Solar-Powered Healthcare Facility",
    text: "A hybrid solar + battery storage system ensuring 24/7 power for critical medical services across regional hospitals.",
    image: media.closeUp,
    highlights: [
      { value: "350 kW", label: "Hybrid solar + storage" },
      { value: "60%", label: "Less grid reliance" },
    ],
  },
];

export const faqs = [
  {
    q: "What renewable energy solutions does Elite Global Energy offer?",
    a: "We provide end-to-end renewable energy solutions, including utility-scale solar power plants, commercial and industrial rooftop solar systems, residential solar installations, solar EPC services, battery energy storage systems (BESS), wind energy consultancy and renewable energy advisory services.",
  },
  {
    q: "Why should businesses invest in commercial rooftop solar systems?",
    a: "Commercial rooftop solar helps businesses reduce electricity costs, improve energy independence, lower carbon emissions and achieve long-term operational savings while supporting sustainability goals.",
  },
  {
    q: "What is included in your Solar EPC services?",
    a: "Our Solar EPC services cover engineering, procurement, project management, installation, testing, commissioning and ongoing support, ensuring seamless execution from concept to completion.",
  },
  {
    q: "What are the benefits of Battery Energy Storage Systems (BESS)?",
    a: "BESS stores excess energy for later use, improves power reliability, reduces peak electricity costs, provides backup power during outages and enhances overall energy efficiency.",
  },
  {
    q: "Do you provide consultancy for renewable energy projects?",
    a: "Yes. We offer renewable energy consultancy, project feasibility studies, technical advisory, project finance support and investment guidance to help clients make informed, financially viable decisions.",
  },
  {
    q: "Which industries and sectors do you serve?",
    a: "We serve residential, commercial, industrial, institutional and utility-scale clients across India, delivering customised renewable energy solutions based on project size, energy requirements and business objectives.",
  },
];


export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
];

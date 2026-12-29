import { DEFAULT_JOB_SOURCES } from "@/types/sources";

export type CompanyCategoryId =
  | "bd_software"
  | "bd_ai_data"
  | "banks"
  | "fintech_nbfi"
  | "telecom"
  | "pharma"
  | "ngos"
  | "bd_mnc"
  | "conglomerates"
  | "consulting"
  | "startups_ecom"
  | "global_ai"
  | "platforms"
  | "other";

export interface CompanyCategoryMeta {
  id: CompanyCategoryId;
  label: string;
  description: string;
}

export interface DirectoryEntry {
  id: string;
  name: string;
  category: CompanyCategoryId;
  kind: "company" | "platform";
  url: string;
  domain: string;
  description: string;
  aliases: string[];
  sourceMatch?: string;
}

export const COMPANY_CATEGORIES: CompanyCategoryMeta[] = [
  { id: "bd_software", label: "BD software & IT", description: "Top software engineering, product and IT services companies in Bangladesh" },
  { id: "bd_ai_data", label: "BD AI, ML & data", description: "AI, machine learning, analytics and data-focused companies in Bangladesh" },
  { id: "banks", label: "Banks", description: "State-owned, private commercial, Islamic and foreign banks in Bangladesh" },
  { id: "fintech_nbfi", label: "Fintech & NBFIs", description: "Mobile financial services, payments and non-bank financial institutions" },
  { id: "telecom", label: "Telecom & ISP", description: "Mobile operators, fiber networks and telecom infrastructure firms" },
  { id: "pharma", label: "Pharma & healthcare", description: "Pharmaceutical manufacturers, diagnostics, hospitals and research centers" },
  { id: "ngos", label: "NGOs, UN & dev", description: "International NGOs, UN agencies, microfinance and development organizations" },
  { id: "bd_mnc", label: "MNCs in BD", description: "Multinational FMCG, tech, energy, logistics, paints and retail brands" },
  { id: "conglomerates", label: "Conglomerates", description: "Major Bangladeshi industrial, manufacturing, cement and steel groups" },
  { id: "consulting", label: "Consulting & audit", description: "Big Four, advisory, research and corporate consulting firms" },
  { id: "startups_ecom", label: "Startups & e-commerce", description: "E-commerce, edtech, mobility, logistics and consumer startups" },
  { id: "global_ai", label: "Global tech & AI", description: "Worldwide AI labs and remote-friendly engineering companies" },
  { id: "platforms", label: "Job platforms & boards", description: "Job boards, aggregators, AI talent networks and ATS portals" },
  { id: "other", label: "Other hiring", description: "Additional active employers discovered in your database" },
];

const CURATED_COMPANIES: DirectoryEntry[] = [
  // ── BD Software & IT Companies ─────────────────────────────────────────────
  { id: "brain-station-23", name: "Brain Station 23", category: "bd_software", kind: "company", url: "https://brainstation-23.com/careers/", domain: "brainstation-23.com", description: "Largest software engineering and cloud firm in Bangladesh", aliases: ["brain station 23", "bs23"] },
  { id: "bjit", name: "BJIT", category: "bd_software", kind: "company", url: "https://bjitgroup.com/career", domain: "bjitgroup.com", description: "Global IT outsourcing and software engineering group", aliases: ["bjit"] },
  { id: "cefalo", name: "Cefalo", category: "bd_software", kind: "company", url: "https://career.cefalo.com/", domain: "cefalo.com", description: "Norwegian-Bangladeshi software development firm", aliases: ["cefalo"] },
  { id: "enosis", name: "Enosis Solutions", category: "bd_software", kind: "company", url: "https://www.enosisbd.com/careers/", domain: "enosisbd.com", description: "Software engineering and product development company in Dhaka", aliases: ["enosis"] },
  { id: "therap-bd", name: "Therap (BD) Ltd.", category: "bd_software", kind: "company", url: "https://therapbd.com/career/", domain: "therapbd.com", description: "Healthcare SaaS engineering office in Dhaka", aliases: ["therap"] },
  { id: "kona-software", name: "Kona Software Lab", category: "bd_software", kind: "company", url: "https://konasl.com/careers/", domain: "konasl.com", description: "Fintech and digital payment platform R&D center", aliases: ["kona software", "konasl"] },
  { id: "vivasoft", name: "Vivasoft", category: "bd_software", kind: "company", url: "https://vivasoftltd.com/career/", domain: "vivasoftltd.com", description: "Software engineering and dedicated team provider", aliases: ["vivasoft"] },
  { id: "selise", name: "SELISE Digital Platforms", category: "bd_software", kind: "company", url: "https://selisegroup.com/careers/", domain: "selisegroup.com", description: "Swiss-Bangladeshi digital platform engineering company", aliases: ["selise"] },
  { id: "kaz-software", name: "Kaz Software", category: "bd_software", kind: "company", url: "https://kaz.com.bd/careers", domain: "kaz.com.bd", description: "Custom software and product engineering company", aliases: ["kaz software"] },
  { id: "datasoft", name: "DataSoft Systems BD", category: "bd_software", kind: "company", url: "https://datasoft-bd.com/career/", domain: "datasoft-bd.com", description: "Enterprise software, fintech and IoT systems firm", aliases: ["datasoft"] },
  { id: "dsi", name: "Dynamic Solution Innovators", category: "bd_software", kind: "company", url: "https://www.dsinnovators.com/career", domain: "dsinnovators.com", description: "Enterprise software and engineering solutions firm", aliases: ["dynamic solution innovators", "dsinnovators"] },
  { id: "tigerit", name: "TigerIT Bangladesh", category: "bd_software", kind: "company", url: "https://www.tigerit.com/careers", domain: "tigerit.com", description: "Biometrics, identity and large-scale systems engineering", aliases: ["tigerit"] },
  { id: "optimizely-bd", name: "Optimizely Bangladesh", category: "bd_software", kind: "company", url: "https://careers.optimizely.com/", domain: "optimizely.com", description: "Digital experience platform engineering hub in Dhaka", aliases: ["optimizely"] },
  { id: "monstarlab", name: "Monstarlab Bangladesh", category: "bd_software", kind: "company", url: "https://monstar-lab.com/global/careers/", domain: "monstar-lab.com", description: "Japanese-owned digital consultancy and engineering hub", aliases: ["monstarlab"] },
  { id: "brac-it", name: "BRAC IT Services (biTS)", category: "bd_software", kind: "company", url: "https://www.bracits.com/career", domain: "bracits.com", description: "Managed IT and software engineering arm of BRAC", aliases: ["brac it", "bracits"] },
  { id: "leads-corp", name: "LEADS Corporation", category: "bd_software", kind: "company", url: "https://www.leads.com.bd/career/", domain: "leads.com.bd", description: "Core banking and enterprise software provider", aliases: ["leads corporation"] },
  { id: "synesis-it", name: "Synesis IT", category: "bd_software", kind: "company", url: "https://synesisit.com.bd/career/", domain: "synesisit.com.bd", description: "Enterprise IT, e-governance and software solutions", aliases: ["synesis it"] },
  { id: "appscode", name: "AppsCode", category: "bd_software", kind: "company", url: "https://appscode.com/careers/", domain: "appscode.com", description: "Kubernetes and cloud-native open-source engineering", aliases: ["appscode"] },
  { id: "orbitax", name: "Orbitax Bangladesh", category: "bd_software", kind: "company", url: "https://www.orbitax.com/careers", domain: "orbitax.com", description: "International tax software engineering office in Dhaka", aliases: ["orbitax"] },
  { id: "relisource", name: "ReliSource", category: "bd_software", kind: "company", url: "https://relisource.com/careers/", domain: "relisource.com", description: "Software product engineering and QA firm", aliases: ["relisource"] },
  { id: "braincraft", name: "Brain Craft Limited", category: "bd_software", kind: "company", url: "https://braincraftapps.com/careers", domain: "braincraftapps.com", description: "Mobile apps and consumer software studio", aliases: ["brain craft", "braincraft"] },
  { id: "wpdeveloper", name: "WPDeveloper", category: "bd_software", kind: "company", url: "https://wpdeveloper.com/career/", domain: "wpdeveloper.com", description: "WordPress plugins and SaaS product company", aliases: ["wpdeveloper"] },
  { id: "ollyo", name: "Ollyo (JoomShaper)", category: "bd_software", kind: "company", url: "https://ollyo.com/careers/", domain: "ollyo.com", description: "Web builder and SaaS product company in Dhaka", aliases: ["ollyo", "joomshaper", "themeum"] },
  { id: "craftsmen", name: "Craftsmen", category: "bd_software", kind: "company", url: "https://craftsmensoftware.com/careers/", domain: "craftsmensoftware.com", description: "Software engineering and European product partner", aliases: ["craftsmen"] },
  { id: "wintel", name: "Wintel Limited", category: "bd_software", kind: "company", url: "https://www.wintelbd.com/career", domain: "wintelbd.com", description: "Enterprise software, VAS and digital solutions", aliases: ["wintel"] },
  { id: "nascenia", name: "Nascenia", category: "bd_software", kind: "company", url: "https://nascenia.com/careers/", domain: "nascenia.com", description: "Ruby, Python and web engineering firm in Dhaka", aliases: ["nascenia"] },
  { id: "welldev", name: "WellDev Bangladesh", category: "bd_software", kind: "company", url: "https://www.welldev.io/careers", domain: "welldev.io", description: "Swiss software engineering company in Dhaka", aliases: ["welldev"] },
  { id: "south-tech", name: "Southtech Group", category: "bd_software", kind: "company", url: "https://www.southtechgroup.com/career/", domain: "southtechgroup.com", description: "Banking, microfinance and ERP software company", aliases: ["southtech"] },
  { id: "csl-software", name: "CSL Software Resources", category: "bd_software", kind: "company", url: "https://cslsoft.com/career/", domain: "cslsoft.com", description: "ERP and business software firm", aliases: ["csl software"] },
  { id: "dohatec", name: "Dohatec New Media", category: "bd_software", kind: "company", url: "https://www.dohatec.com/careers", domain: "dohatec.com", description: "e-GP, PKI and digital security/software company", aliases: ["dohatec"] },
  { id: "spectrum-it", name: "Spectrum Software", category: "bd_software", kind: "company", url: "https://www.spectrum-bd.com/career/", domain: "spectrum-bd.com", description: "Software and IT infrastructure solutions", aliases: ["spectrum software"] },
  { id: "brotecs", name: "Brotecs Technologies", category: "bd_software", kind: "company", url: "https://www.brotecs.com/careers/", domain: "brotecs.com", description: "Embedded, avionics and software engineering", aliases: ["brotecs"] },
  { id: "strativ", name: "Strativ", category: "bd_software", kind: "company", url: "https://strativ.se/en/career", domain: "strativ.se", description: "Swedish-Bangladeshi software development firm", aliases: ["strativ"] },
  { id: "we-devs", name: "weDevs", category: "bd_software", kind: "company", url: "https://wedevs.com/careers", domain: "wedevs.com", description: "Global WordPress and SaaS product company in Dhaka", aliases: ["wedevs"] },
  { id: "next-ventures", name: "Next Ventures", category: "bd_software", kind: "company", url: "https://career.nextventures.io/", domain: "nextventures.io", description: "Global prop-trading tech and fintech engineering hub", aliases: ["next ventures"] },

  // ── BD AI, ML & Data Companies ─────────────────────────────────────────────
  { id: "augmedix-bd", name: "Augmedix Bangladesh", category: "bd_ai_data", kind: "company", url: "https://augmedix.com/careers/", domain: "augmedix.com", description: "AI-powered medical documentation and NLP platform", aliases: ["augmedix"] },
  { id: "inverse-ai", name: "Inverse.AI", category: "bd_ai_data", kind: "company", url: "https://inverseai.com/careers", domain: "inverseai.com", description: "AI, mobile and machine learning product studio in Dhaka", aliases: ["inverse ai", "inverse.ai"] },
  { id: "samsung-rd-bd", name: "Samsung R&D Institute BD", category: "bd_ai_data", kind: "company", url: "https://research.samsung.com/srbd", domain: "research.samsung.com", description: "AI, vision, mobile and systems R&D center in Dhaka", aliases: ["samsung r&d", "srbd"] },
  { id: "gaze-bd", name: "Gaze", category: "bd_ai_data", kind: "company", url: "https://www.gaze.ai/", domain: "gaze.ai", description: "Computer vision and visual AI company founded in BD", aliases: ["gaze ai", "gaze"] },
  { id: "alice-labs", name: "Alice Labs", category: "bd_ai_data", kind: "company", url: "https://www.getalice.ai/", domain: "getalice.ai", description: "AI customer support automation startup", aliases: ["alice labs", "getalice"] },
  { id: "intellegence-bd", name: "Intellegenz / Intelligent Machines", category: "bd_ai_data", kind: "company", url: "https://www.intelligentmachines.ai/", domain: "intelligentmachines.ai", description: "Enterprise AI and data science company in Dhaka", aliases: ["intelligent machines"] },
  { id: "markopolo", name: "Markopolo.ai", category: "bd_ai_data", kind: "company", url: "https://markopolo.ai/careers", domain: "markopolo.ai", description: "AI marketing automation platform from Bangladesh", aliases: ["markopolo"] },
  { id: "hishab", name: "Hishab", category: "bd_ai_data", kind: "company", url: "https://www.hishab.co/", domain: "hishab.co", description: "Bangla voice AI and conversational computing company", aliases: ["hishab"] },
  { id: "bengal-ai", name: "Bengal.AI", category: "bd_ai_data", kind: "company", url: "https://bengal.ai/", domain: "bengal.ai", description: "Applied AI research and open-source ML community/lab", aliases: ["bengal.ai", "bengal ai"] },
  { id: "dnet", name: "Dnet", category: "bd_ai_data", kind: "company", url: "https://dnet.org.bd/career", domain: "dnet.org.bd", description: "Data, digital development and research social enterprise", aliases: ["dnet"] },
  { id: "quant-fintech", name: "Field Nation Bangladesh", category: "bd_ai_data", kind: "company", url: "https://fieldnation.com/careers", domain: "fieldnation.com", description: "Data-driven field service marketplace engineering hub", aliases: ["field nation"] },
  { id: "turing-bd", name: "Turing (Remote BD)", category: "bd_ai_data", kind: "company", url: "https://www.turing.com/jobs", domain: "turing.com", description: "AI training and remote engineering platform hiring in BD", aliases: ["turing"] },

  // ── Banks (State-Owned, Private, Islamic & Foreign) ────────────────────────
  { id: "bangladesh-bank", name: "Bangladesh Bank", category: "banks", kind: "company", url: "https://erecruitment.bb.org.bd/", domain: "erecruitment.bb.org.bd", description: "Central bank & Bankers' Selection Committee recruitment portal", aliases: ["bangladesh bank"] },
  { id: "sonali-bank", name: "Sonali Bank PLC", category: "banks", kind: "company", url: "https://www.sonalibank.com.bd/", domain: "sonalibank.com.bd", description: "Largest state-owned commercial bank in Bangladesh", aliases: ["sonali bank"] },
  { id: "janata-bank", name: "Janata Bank PLC", category: "banks", kind: "company", url: "https://www.jb.com.bd/", domain: "jb.com.bd", description: "State-owned commercial bank", aliases: ["janata bank"] },
  { id: "agrani-bank", name: "Agrani Bank PLC", category: "banks", kind: "company", url: "https://www.agranibank.org/", domain: "agranibank.org", description: "State-owned commercial bank", aliases: ["agrani bank"] },
  { id: "rupali-bank", name: "Rupali Bank PLC", category: "banks", kind: "company", url: "https://rupalibank.org/", domain: "rupalibank.org", description: "State-owned commercial bank", aliases: ["rupali bank"] },
  { id: "basic-bank", name: "BASIC Bank Limited", category: "banks", kind: "company", url: "https://www.basicbanklimited.com/", domain: "basicbanklimited.com", description: "State-owned specialized bank", aliases: ["basic bank"] },
  { id: "krishi-bank", name: "Bangladesh Krishi Bank", category: "banks", kind: "company", url: "https://www.krishibank.org.bd/", domain: "krishibank.org.bd", description: "State-owned specialized agricultural bank", aliases: ["krishi bank"] },
  { id: "brac-bank", name: "BRAC Bank PLC", category: "banks", kind: "company", url: "https://www.bracbank.com/en/career", domain: "bracbank.com", description: "Leading private commercial bank focused on SME & digital", aliases: ["brac bank"] },
  { id: "city-bank", name: "The City Bank PLC", category: "banks", kind: "company", url: "https://www.thecitybank.com/career", domain: "thecitybank.com", description: "Leading private commercial bank (Citytouch, AMEX)", aliases: ["city bank", "the city bank"] },
  { id: "dbbl", name: "Dutch-Bangla Bank (DBBL)", category: "banks", kind: "company", url: "https://app.dutchbanglabank.com/Online_Job/", domain: "dutchbanglabank.com", description: "Major commercial and digital banking institution", aliases: ["dutch-bangla", "dutch bangla", "dbbl"] },
  { id: "ebl", name: "Eastern Bank PLC (EBL)", category: "banks", kind: "company", url: "https://www.ebl.com.bd/career", domain: "ebl.com.bd", description: "Private commercial bank known for digital banking", aliases: ["eastern bank", "ebl"] },
  { id: "islami-bank", name: "Islami Bank Bangladesh", category: "banks", kind: "company", url: "https://career.islamibankbd.com/", domain: "islamibankbd.com", description: "Largest Shariah-based commercial bank in Bangladesh", aliases: ["islami bank", "ibbl"] },
  { id: "mtb", name: "Mutual Trust Bank (MTB)", category: "banks", kind: "company", url: "https://www.mutualtrustbank.com/career/", domain: "mutualtrustbank.com", description: "Private commercial bank in Bangladesh", aliases: ["mutual trust bank", "mtb"] },
  { id: "prime-bank", name: "Prime Bank PLC", category: "banks", kind: "company", url: "https://www.primebank.com.bd/career", domain: "primebank.com.bd", description: "Private commercial bank with strong tech initiatives", aliases: ["prime bank"] },
  { id: "ucb", name: "United Commercial Bank (UCB)", category: "banks", kind: "company", url: "https://www.ucb.com.bd/career", domain: "ucb.com.bd", description: "Private commercial bank in Bangladesh", aliases: ["united commercial bank", "ucb"] },
  { id: "dhaka-bank", name: "Dhaka Bank PLC", category: "banks", kind: "company", url: "https://dhakabankltd.com/career/", domain: "dhakabankltd.com", description: "Private commercial bank", aliases: ["dhaka bank"] },
  { id: "pubali-bank", name: "Pubali Bank PLC", category: "banks", kind: "company", url: "https://www.pubalibangla.com/career", domain: "pubalibangla.com", description: "Largest private commercial bank by branch network", aliases: ["pubali bank"] },
  { id: "trust-bank", name: "Trust Bank PLC", category: "banks", kind: "company", url: "https://www.tblbd.com/career", domain: "tblbd.com", description: "Private commercial bank", aliases: ["trust bank"] },
  { id: "southeast-bank", name: "Southeast Bank PLC", category: "banks", kind: "company", url: "https://www.southeastbank.com.bd/career", domain: "southeastbank.com.bd", description: "Private commercial bank", aliases: ["southeast bank"] },
  { id: "bank-asia", name: "Bank Asia PLC", category: "banks", kind: "company", url: "https://www.bankasia-bd.com/about/career", domain: "bankasia-bd.com", description: "Private commercial bank leading agent banking", aliases: ["bank asia"] },
  { id: "jamuna-bank", name: "Jamuna Bank PLC", category: "banks", kind: "company", url: "https://jamunabankbd.com/career", domain: "jamunabankbd.com", description: "Private commercial bank", aliases: ["jamuna bank"] },
  { id: "premier-bank", name: "The Premier Bank PLC", category: "banks", kind: "company", url: "https://premierbankltd.com/pbl/career/", domain: "premierbankltd.com", description: "Private commercial bank", aliases: ["premier bank"] },
  { id: "ncc-bank", name: "NCC Bank PLC", category: "banks", kind: "company", url: "https://www.nccbank.com.bd/career", domain: "nccbank.com.bd", description: "Private commercial bank", aliases: ["ncc bank"] },
  { id: "mercantile-bank", name: "Mercantile Bank PLC", category: "banks", kind: "company", url: "https://www.mblbd.com/career", domain: "mblbd.com", description: "Private commercial bank", aliases: ["mercantile bank"] },
  { id: "one-bank", name: "ONE Bank PLC", category: "banks", kind: "company", url: "https://www.onebank.com.bd/career/", domain: "onebank.com.bd", description: "Private commercial bank", aliases: ["one bank"] },
  { id: "midland-bank", name: "Midland Bank PLC", category: "banks", kind: "company", url: "https://www.midlandbankbd.net/career/", domain: "midlandbankbd.net", description: "Private commercial bank", aliases: ["midland bank"] },
  { id: "meghna-bank", name: "Meghna Bank PLC", category: "banks", kind: "company", url: "https://www.meghnabank.com.bd/career", domain: "meghnabank.com.bd", description: "Private commercial bank", aliases: ["meghna bank"] },
  { id: "nrb-bank", name: "NRB Bank PLC", category: "banks", kind: "company", url: "https://www.nrbbankbd.com/career/", domain: "nrbbankbd.com", description: "Private commercial bank", aliases: ["nrb bank"] },
  { id: "al-arafah", name: "Al-Arafah Islami Bank", category: "banks", kind: "company", url: "https://www.aibl.com.bd/career/", domain: "aibl.com.bd", description: "Shariah-based private commercial bank", aliases: ["al-arafah", "aibl"] },
  { id: "shahjalal-islami", name: "Shahjalal Islami Bank", category: "banks", kind: "company", url: "https://www.sjiblbd.com/career.php", domain: "sjiblbd.com", description: "Shariah-based private commercial bank", aliases: ["shahjalal islami"] },
  { id: "exim-bank", name: "EXIM Bank PLC", category: "banks", kind: "company", url: "https://www.eximbankbd.com/career", domain: "eximbankbd.com", description: "Shariah-based commercial bank", aliases: ["exim bank"] },
  { id: "community-bank", name: "Community Bank BD", category: "banks", kind: "company", url: "https://www.communitybankbd.com/career", domain: "communitybankbd.com", description: "Commercial bank owned by Bangladesh Police Welfare Trust", aliases: ["community bank"] },
  { id: "scb-bd", name: "Standard Chartered BD", category: "banks", kind: "company", url: "https://www.sc.com/en/careers/", domain: "sc.com", description: "Leading multinational bank in Bangladesh", aliases: ["standard chartered"] },
  { id: "hsbc-bd", name: "HSBC Bangladesh", category: "banks", kind: "company", url: "https://www.hsbc.com/careers", domain: "hsbc.com", description: "Global banking and financial services group", aliases: ["hsbc"] },
  { id: "citibank-bd", name: "Citibank N.A. Bangladesh", category: "banks", kind: "company", url: "https://jobs.citi.com/", domain: "jobs.citi.com", description: "Global corporate & institutional bank", aliases: ["citibank"] },

  // ── Fintech & NBFIs ────────────────────────────────────────────────────────
  { id: "bkash", name: "bKash Limited", category: "fintech_nbfi", kind: "company", url: "https://www.bkash.com/en/about/career", domain: "bkash.com", description: "Largest mobile financial service in Bangladesh", aliases: ["bkash"] },
  { id: "nagad", name: "Nagad", category: "fintech_nbfi", kind: "company", url: "https://nagad.com.bd/career/", domain: "nagad.com.bd", description: "Digital financial service platform", aliases: ["nagad"] },
  { id: "upay", name: "Upay (UCB Fintech)", category: "fintech_nbfi", kind: "company", url: "https://www.upaybd.com/career", domain: "upaybd.com", description: "Mobile financial service by UCB", aliases: ["upay", "ucb fintech"] },
  { id: "tap", name: "tap (Trust Axiata Pay)", category: "fintech_nbfi", kind: "company", url: "https://trustaxiatapay.com/", domain: "trustaxiatapay.com", description: "Joint-venture digital wallet platform", aliases: ["trust axiata pay"] },
  { id: "sslcommerz", name: "SSL Wireless / SSLCommerz", category: "fintech_nbfi", kind: "company", url: "https://www.sslwireless.com/career/", domain: "sslwireless.com", description: "Leading payment gateway and fintech company", aliases: ["sslcommerz", "ssl wireless"] },
  { id: "shurjopay", name: "shurjoPay (shurjoMukhi)", category: "fintech_nbfi", kind: "company", url: "https://shurjopay.com.bd/", domain: "shurjopay.com.bd", description: "Online payment gateway provider", aliases: ["shurjopay", "shurjomukhi"] },
  { id: "circle-fintech", name: "Circle Fintech", category: "fintech_nbfi", kind: "company", url: "https://circlefintech.com/", domain: "circlefintech.com", description: "Digital lending and fintech platform", aliases: ["circle fintech"] },
  { id: "idlc", name: "IDLC Finance PLC", category: "fintech_nbfi", kind: "company", url: "https://idlc.com/careers.php", domain: "idlc.com", description: "Largest non-bank financial institution in Bangladesh", aliases: ["idlc"] },
  { id: "ipdc", name: "IPDC Finance PLC", category: "fintech_nbfi", kind: "company", url: "https://www.ipdcbd.com/career", domain: "ipdcbd.com", description: "Leading NBFI and digital supply-chain finance", aliases: ["ipdc"] },
  { id: "lankabangla", name: "LankaBangla Finance", category: "fintech_nbfi", kind: "company", url: "https://www.lankabangla.com/career/", domain: "lankabangla.com", description: "Major NBFI and securities platform", aliases: ["lankabangla"] },
  { id: "dbh", name: "DBH Finance PLC", category: "fintech_nbfi", kind: "company", url: "https://www.dbhfinance.com/career", domain: "dbhfinance.com", description: "Specialist housing finance institution", aliases: ["dbh finance", "delta brac housing"] },
  { id: "united-finance", name: "United Finance PLC", category: "fintech_nbfi", kind: "company", url: "https://www.unitedfinance.com.bd/career", domain: "unitedfinance.com.bd", description: "Non-bank financial institution", aliases: ["united finance"] },
  { id: "icb", name: "ICB (Investment Corp of BD)", category: "fintech_nbfi", kind: "company", url: "https://www.icb.gov.bd/", domain: "icb.gov.bd", description: "State-owned investment and capital market institution", aliases: ["investment corporation of bangladesh"] },

  // ── Telecom & ISP ──────────────────────────────────────────────────────────
  { id: "grameenphone", name: "Grameenphone", category: "telecom", kind: "company", url: "https://www.grameenphone.com/about/career", domain: "grameenphone.com", description: "Largest telecom operator in Bangladesh (Telenor)", aliases: ["grameenphone", "telenor"] },
  { id: "robi", name: "Robi Axiata & Airtel", category: "telecom", kind: "company", url: "https://www.robi.com.bd/en/corporate/career", domain: "robi.com.bd", description: "Digital telecom operator in Bangladesh", aliases: ["robi axiata", "robi", "airtel bangladesh"] },
  { id: "banglalink", name: "Banglalink (VEON)", category: "telecom", kind: "company", url: "https://www.banglalink.net/en/about-us/careers", domain: "banglalink.net", description: "Digital telecom operator backed by VEON", aliases: ["banglalink", "veon"] },
  { id: "teletalk", name: "Teletalk Bangladesh", category: "telecom", kind: "company", url: "https://www.teletalk.com.bd/en/career", domain: "teletalk.com.bd", description: "State-owned mobile network operator", aliases: ["teletalk"] },
  { id: "summit-comms", name: "Summit Communications", category: "telecom", kind: "company", url: "https://www.summitcommunications.net/career", domain: "summitcommunications.net", description: "Major NTTN fiber optic infrastructure operator", aliases: ["summit communications"] },
  { id: "fiber-home", name: "Fiber@Home", category: "telecom", kind: "company", url: "https://www.fiberathome.net/career", domain: "fiberathome.net", description: "Nationwide telecom transmission network", aliases: ["fiber@home", "fiber at home"] },
  { id: "link3", name: "Link3 Technologies", category: "telecom", kind: "company", url: "https://link3.net/career", domain: "link3.net", description: "Leading ISP and enterprise connectivity provider", aliases: ["link3"] },
  { id: "amber-it", name: "Amber IT", category: "telecom", kind: "company", url: "https://www.amberit.com.bd/career", domain: "amberit.com.bd", description: "Nationwide ISP and cloud/data center provider", aliases: ["amber it"] },
  { id: "carnival", name: "Carnival Internet", category: "telecom", kind: "company", url: "https://carnival.com.bd/career", domain: "carnival.com.bd", description: "Consumer broadband and ISP network", aliases: ["carnival internet"] },

  // ── Pharmaceuticals & Healthcare ───────────────────────────────────────────
  { id: "square-pharma", name: "Square Pharmaceuticals", category: "pharma", kind: "company", url: "https://career.squarepharma.com.bd/", domain: "squarepharma.com.bd", description: "Largest pharmaceutical manufacturer in Bangladesh", aliases: ["square pharma", "square pharmaceuticals"] },
  { id: "incepta", name: "Incepta Pharmaceuticals", category: "pharma", kind: "company", url: "https://www.inceptapharma.com/career", domain: "inceptapharma.com", description: "Leading pharma and vaccine manufacturer", aliases: ["incepta"] },
  { id: "beximco-pharma", name: "Beximco Pharmaceuticals", category: "pharma", kind: "company", url: "https://www.beximcopharma.com/career", domain: "beximcopharma.com", description: "Global generic pharma exporter from Bangladesh", aliases: ["beximco pharma"] },
  { id: "renata", name: "Renata PLC", category: "pharma", kind: "company", url: "https://renata-ltd.com/career/", domain: "renata-ltd.com", description: "Top pharmaceutical and animal health company", aliases: ["renata"] },
  { id: "eskayef", name: "Eskayef (SK+F)", category: "pharma", kind: "company", url: "https://www.skfbd.com/career", domain: "skfbd.com", description: "Leading pharmaceutical company (Transcom Group)", aliases: ["eskayef", "sk+f"] },
  { id: "healthcare-pharma", name: "Healthcare Pharmaceuticals", category: "pharma", kind: "company", url: "https://www.hplbd.com/career.php", domain: "hplbd.com", description: "Major research-oriented pharmaceutical firm", aliases: ["healthcare pharma"] },
  { id: "radiant-pharma", name: "Radiant Pharmaceuticals", category: "pharma", kind: "company", url: "https://www.radiantpharmacorp.com/career", domain: "radiantpharmacorp.com", description: "Fast-growing pharmaceutical company in Bangladesh", aliases: ["radiant pharma", "radiant pharmaceuticals"] },
  { id: "aristopharma", name: "Aristopharma Limited", category: "pharma", kind: "company", url: "https://www.aristopharma.com/career", domain: "aristopharma.com", description: "Top-tier pharmaceutical manufacturer", aliases: ["aristopharma"] },
  { id: "opsonin", name: "Opsonin Pharma", category: "pharma", kind: "company", url: "https://www.opsonin-pharma.com/career", domain: "opsonin-pharma.com", description: "Major pharmaceutical company in Bangladesh", aliases: ["opsonin"] },
  { id: "acme-pharma", name: "ACME Laboratories", category: "pharma", kind: "company", url: "https://www.acmeglobal.com/career/", domain: "acmeglobal.com", description: "Established pharma manufacturer", aliases: ["acme laboratories", "acme pharma"] },
  { id: "beacon-pharma", name: "Beacon Pharmaceuticals", category: "pharma", kind: "company", url: "https://www.beaconpharma.com.bd/career", domain: "beaconpharma.com.bd", description: "Leading oncology and biotech pharma firm", aliases: ["beacon pharma"] },
  { id: "popular-pharma", name: "Popular Pharmaceuticals", category: "pharma", kind: "company", url: "https://www.popular-pharma.com/career", domain: "popular-pharma.com", description: "Pharma manufacturer & healthcare group", aliases: ["popular pharma"] },
  { id: "drug-intl", name: "Drug International", category: "pharma", kind: "company", url: "https://www.drug-international.com/career", domain: "drug-international.com", description: "Pharmaceutical manufacturer", aliases: ["drug international"] },
  { id: "novartis-bd", name: "Novartis Bangladesh", category: "pharma", kind: "company", url: "https://www.novartis.com/careers", domain: "novartis.com", description: "Swiss multinational pharmaceutical company", aliases: ["novartis"] },
  { id: "synovia", name: "Synovia Pharma (ex-Sanofi)", category: "pharma", kind: "company", url: "https://www.synoviapharma.com/career", domain: "synoviapharma.com", description: "Major pharmaceutical firm (Beximco/Sanofi heritage)", aliases: ["synovia", "sanofi"] },
  { id: "icddrb", name: "icddr,b", category: "pharma", kind: "company", url: "https://career.icddrb.org/", domain: "icddrb.org", description: "International health & clinical research center in Dhaka", aliases: ["icddr,b", "icddrb"] },
  { id: "evercare", name: "Evercare Hospital Dhaka", category: "pharma", kind: "company", url: "https://www.evercarebd.com/career/", domain: "evercarebd.com", description: "Multi-disciplinary tertiary hospital network", aliases: ["evercare"] },
  { id: "united-hospital", name: "United Hospital", category: "pharma", kind: "company", url: "https://www.uhlbd.com/career", domain: "uhlbd.com", description: "Private tertiary hospital in Dhaka", aliases: ["united hospital"] },
  { id: "labaid", name: "Labaid Group", category: "pharma", kind: "company", url: "https://labaidgroup.com/career", domain: "labaidgroup.com", description: "Diagnostics, hospitals and pharma group", aliases: ["labaid"] },

  // ── NGOs, UN & Development ─────────────────────────────────────────────────
  { id: "brac", name: "BRAC", category: "ngos", kind: "company", url: "https://careers.brac.net/", domain: "careers.brac.net", description: "World's largest NGO, headquartered in Dhaka", aliases: ["brac"] },
  { id: "save-children", name: "Save the Children BD", category: "ngos", kind: "company", url: "https://bangladesh.savethechildren.net/careers", domain: "savethechildren.net", description: "International child rights & development NGO", aliases: ["save the children"] },
  { id: "unicef-bd", name: "UNICEF Bangladesh", category: "ngos", kind: "company", url: "https://jobs.unicef.org/en-us/filter/?location=bangladesh", domain: "unicef.org", description: "UN agency for children's rights & health", aliases: ["unicef"] },
  { id: "undp-bd", name: "UNDP Bangladesh", category: "ngos", kind: "company", url: "https://www.undp.org/bangladesh/careers", domain: "undp.org", description: "UN Development Programme in Bangladesh", aliases: ["undp"] },
  { id: "wfp-bd", name: "WFP Bangladesh", category: "ngos", kind: "company", url: "https://www.wfp.org/careers", domain: "wfp.org", description: "UN World Food Programme", aliases: ["wfp", "world food programme"] },
  { id: "who-bd", name: "WHO Bangladesh", category: "ngos", kind: "company", url: "https://www.who.int/careers", domain: "who.int", description: "World Health Organization", aliases: ["world health organization"] },
  { id: "unhcr-bd", name: "UNHCR Bangladesh", category: "ngos", kind: "company", url: "https://www.unhcr.org/careers", domain: "unhcr.org", description: "UN Refugee Agency", aliases: ["unhcr"] },
  { id: "unfpa-bd", name: "UNFPA Bangladesh", category: "ngos", kind: "company", url: "https://bangladesh.unfpa.org/en/vacancies", domain: "unfpa.org", description: "UN Population Fund", aliases: ["unfpa"] },
  { id: "iom-bd", name: "IOM Bangladesh", category: "ngos", kind: "company", url: "https://bangladesh.iom.int/careers", domain: "iom.int", description: "International Organization for Migration", aliases: ["iom"] },
  { id: "ilo-bd", name: "ILO Bangladesh", category: "ngos", kind: "company", url: "https://www.ilo.org/bangladesh/about-us/work-with-us", domain: "ilo.org", description: "International Labour Organization", aliases: ["ilo"] },
  { id: "plan-intl", name: "Plan International BD", category: "ngos", kind: "company", url: "https://jobs.plan-international.org/", domain: "plan-international.org", description: "Global development & humanitarian NGO", aliases: ["plan international"] },
  { id: "care-bd", name: "CARE Bangladesh", category: "ngos", kind: "company", url: "https://www.carebangladesh.org/career.php", domain: "carebangladesh.org", description: "International humanitarian and poverty-fighting NGO", aliases: ["care bangladesh"] },
  { id: "world-vision", name: "World Vision BD", category: "ngos", kind: "company", url: "https://www.wvi.org/bangladesh/careers", domain: "wvi.org", description: "Child-focused humanitarian NGO", aliases: ["world vision"] },
  { id: "actionaid", name: "ActionAid Bangladesh", category: "ngos", kind: "company", url: "https://jobs.actionaidbd.org/", domain: "actionaidbd.org", description: "Social justice and development NGO", aliases: ["actionaid"] },
  { id: "wateraid", name: "WaterAid Bangladesh", category: "ngos", kind: "company", url: "https://www.wateraid.org/bd/jobs", domain: "wateraid.org", description: "Clean water, sanitation and hygiene NGO", aliases: ["wateraid"] },
  { id: "oxfam", name: "Oxfam in Bangladesh", category: "ngos", kind: "company", url: "https://jobs.oxfam.org.uk/", domain: "oxfam.org.uk", description: "Global humanitarian and inequality NGO", aliases: ["oxfam"] },
  { id: "islamic-relief", name: "Islamic Relief BD", category: "ngos", kind: "company", url: "https://islamicrelief.org.bd/career/", domain: "islamicrelief.org.bd", description: "Humanitarian relief and development NGO", aliases: ["islamic relief"] },
  { id: "msf", name: "Médecins Sans Frontières (MSF)", category: "ngos", kind: "company", url: "https://www.msf.org/work-us", domain: "msf.org", description: "International medical humanitarian organization", aliases: ["msf", "doctors without borders"] },
  { id: "asa", name: "ASA", category: "ngos", kind: "company", url: "https://www.asa.org.bd/career/", domain: "asa.org.bd", description: "Major microfinance and development NGO", aliases: ["asa ngo"] },
  { id: "tmss", name: "TMSS", category: "ngos", kind: "company", url: "https://tmss-bd.org/career/", domain: "tmss-bd.org", description: "Large national development & microfinance NGO", aliases: ["tmss"] },
  { id: "shakti", name: "Shakti Foundation", category: "ngos", kind: "company", url: "https://www.shakti.org.bd/career", domain: "shakti.org.bd", description: "Women-focused microfinance & health NGO", aliases: ["shakti foundation"] },
  { id: "sajida", name: "Sajida Foundation", category: "ngos", kind: "company", url: "https://www.sajida.org/career", domain: "sajida.org", description: "Value-driven development & health NGO", aliases: ["sajida foundation"] },
  { id: "buro-bd", name: "BURO Bangladesh", category: "ngos", kind: "company", url: "https://www.burobd.org/career", domain: "burobd.org", description: "Major national microfinance organization", aliases: ["buro bangladesh"] },
  { id: "friendship", name: "Friendship NGO", category: "ngos", kind: "company", url: "https://friendship.ngo/careers/", domain: "friendship.ngo", description: "Social purpose organization serving remote areas", aliases: ["friendship"] },
  { id: "jaago", name: "JAAGO Foundation", category: "ngos", kind: "company", url: "https://jaago.com.bd/career/", domain: "jaago.com.bd", description: "Education and youth development NGO", aliases: ["jaago"] },
  { id: "room-to-read", name: "Room to Read BD", category: "ngos", kind: "company", url: "https://www.roomtoread.org/careers/", domain: "roomtoread.org", description: "Literacy and girls' education NGO", aliases: ["room to read"] },

  // ── MNCs in Bangladesh ─────────────────────────────────────────────────────
  { id: "huawei-bd", name: "Huawei Bangladesh", category: "bd_mnc", kind: "company", url: "https://career.huawei.com/", domain: "huawei.com", description: "Global ICT infrastructure and cloud provider", aliases: ["huawei"] },
  { id: "ericsson-bd", name: "Ericsson Bangladesh", category: "bd_mnc", kind: "company", url: "https://jobs.ericsson.com/", domain: "ericsson.com", description: "Telecom network technology and software MNC", aliases: ["ericsson"] },
  { id: "siemens-bd", name: "Siemens Bangladesh", category: "bd_mnc", kind: "company", url: "https://jobs.siemens.com/", domain: "siemens.com", description: "Global industrial automation & energy tech", aliases: ["siemens"] },
  { id: "microsoft-bd", name: "Microsoft Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.microsoft.com/", domain: "microsoft.com", description: "Global software and cloud leader", aliases: ["microsoft"] },
  { id: "oracle-bd", name: "Oracle Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.oracle.com/", domain: "oracle.com", description: "Enterprise cloud and database MNC", aliases: ["oracle"] },
  { id: "ibm-bd", name: "IBM Bangladesh", category: "bd_mnc", kind: "company", url: "https://www.ibm.com/careers", domain: "ibm.com", description: "Enterprise AI, cloud and consulting MNC", aliases: ["ibm"] },
  { id: "unilever-bd", name: "Unilever Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.unilever.com/", domain: "unilever.com", description: "Leading FMCG multinational in Bangladesh", aliases: ["unilever"] },
  { id: "bat-bd", name: "BAT Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.bat.com/", domain: "bat.com", description: "Multinational consumer goods company", aliases: ["british american tobacco", "bat bangladesh", "batb"] },
  { id: "nestle-bd", name: "Nestlé Bangladesh", category: "bd_mnc", kind: "company", url: "https://www.nestle.com.bd/jobs", domain: "nestle.com.bd", description: "Global food and beverage multinational", aliases: ["nestle", "nestlé"] },
  { id: "reckitt-bd", name: "Reckitt Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.reckitt.com/", domain: "reckitt.com", description: "Global health & hygiene consumer MNC", aliases: ["reckitt"] },
  { id: "marico-bd", name: "Marico Bangladesh", category: "bd_mnc", kind: "company", url: "https://marico.com/bangladesh/careers", domain: "marico.com", description: "Consumer products multinational in Dhaka", aliases: ["marico"] },
  { id: "jti-bd", name: "Japan Tobacco Intl (JTI)", category: "bd_mnc", kind: "company", url: "https://jobs.jti.com/", domain: "jti.com", description: "Global tobacco & FMCG multinational", aliases: ["japan tobacco", "jti"] },
  { id: "chevron-bd", name: "Chevron Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.chevron.com/", domain: "chevron.com", description: "Major international energy and gas producer in BD", aliases: ["chevron"] },
  { id: "linde-bd", name: "Linde Bangladesh", category: "bd_mnc", kind: "company", url: "https://www.linde.com/careers", domain: "linde.com", description: "Global industrial gases and engineering MNC", aliases: ["linde"] },
  { id: "lafargeholcim-bd", name: "LafargeHolcim Bangladesh", category: "bd_mnc", kind: "company", url: "https://www.lafargeholcim.com.bd/careers", domain: "lafargeholcim.com.bd", description: "Global building materials & cement MNC", aliases: ["lafargeholcim"] },
  { id: "berger-bd", name: "Berger Paints Bangladesh", category: "bd_mnc", kind: "company", url: "https://www.bergerbd.com/career/", domain: "bergerbd.com", description: "Market-leading paints & coatings multinational", aliases: ["berger"] },
  { id: "maersk-bd", name: "Maersk Bangladesh", category: "bd_mnc", kind: "company", url: "https://www.maersk.com/careers", domain: "maersk.com", description: "Global shipping and integrated logistics MNC", aliases: ["maersk"] },
  { id: "dhl-bd", name: "DHL Express Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.dhl.com/", domain: "dhl.com", description: "Global express delivery and logistics company", aliases: ["dhl"] },
  { id: "avery-dennison", name: "Avery Dennison BD", category: "bd_mnc", kind: "company", url: "https://www.averydennison.com/en/home/about-us/careers.html", domain: "averydennison.com", description: "Global materials science and labeling MNC", aliases: ["avery dennison"] },
  { id: "bata-bd", name: "Bata Shoe Company BD", category: "bd_mnc", kind: "company", url: "https://www.batabd.com/pages/career", domain: "batabd.com", description: "Global footwear retail multinational", aliases: ["bata"] },
  { id: "coca-cola-bd", name: "Coca-Cola Bangladesh", category: "bd_mnc", kind: "company", url: "https://careers.coca-colacompany.com/", domain: "coca-colacompany.com", description: "Global beverage leader", aliases: ["coca-cola", "coca cola"] },

  // ── Conglomerates & Industrial ─────────────────────────────────────────────
  { id: "walton", name: "Walton Hi-Tech & Digi-Tech", category: "conglomerates", kind: "company", url: "https://waltonbd.com/career", domain: "waltonbd.com", description: "Electronics, hardware and software conglomerate", aliases: ["walton"] },
  { id: "square-group", name: "Square Group", category: "conglomerates", kind: "company", url: "https://career.squaregroup.com/", domain: "squaregroup.com", description: "Diversified pharma, FMCG and textiles group", aliases: ["square group"] },
  { id: "beximco-group", name: "Beximco Group", category: "conglomerates", kind: "company", url: "https://www.beximco.com/careers", domain: "beximco.com", description: "Diversified industrial and pharma conglomerate", aliases: ["beximco"] },
  { id: "aci", name: "ACI Limited", category: "conglomerates", kind: "company", url: "https://www.aci-bd.com/career.html", domain: "aci-bd.com", description: "Conglomerate across pharma, retail and agribusiness", aliases: ["aci limited", "aci bd"] },
  { id: "pran-rfl", name: "PRAN-RFL Group", category: "conglomerates", kind: "company", url: "https://career.pranrflgroup.com/", domain: "pranrflgroup.com", description: "Large food, retail and industrial conglomerate", aliases: ["pran-rfl", "pran", "rfl"] },
  { id: "akij", name: "Akij Group / AkijBashir", category: "conglomerates", kind: "company", url: "https://www.akijbashir.com/career", domain: "akijbashir.com", description: "Major Bangladeshi industrial conglomerate", aliases: ["akij"] },
  { id: "bashundhara", name: "Bashundhara Group", category: "conglomerates", kind: "company", url: "https://www.bashundharagroup.com/career", domain: "bashundharagroup.com", description: "One of the largest industrial conglomerates in BD", aliases: ["bashundhara"] },
  { id: "meghna-group", name: "Meghna Group (MGI)", category: "conglomerates", kind: "company", url: "https://www.mgi.org/career", domain: "mgi.org", description: "Major FMCG, cement, chemical and energy conglomerate", aliases: ["meghna group", "mgi"] },
  { id: "city-group", name: "City Group", category: "conglomerates", kind: "company", url: "https://www.citygroup.com.bd/career", domain: "citygroup.com.bd", description: "Major FMCG, flour, oil and consumer conglomerate", aliases: ["city group"] },
  { id: "transcom", name: "Transcom Group", category: "conglomerates", kind: "company", url: "https://www.transcombd.com/career", domain: "transcombd.com", description: "Beverages, pharma, electronics and media group", aliases: ["transcom"] },
  { id: "summit-group", name: "Summit Group", category: "conglomerates", kind: "company", url: "https://www.summitpowerinternational.com/careers", domain: "summitpowerinternational.com", description: "Infrastructure, power, telecom and port conglomerate", aliases: ["summit group", "summit power"] },
  { id: "dbl-group", name: "DBL Group", category: "conglomerates", kind: "company", url: "https://www.dbl-group.com/career/", domain: "dbl-group.com", description: "Diversified apparel, ceramics, telecom and pharma group", aliases: ["dbl group"] },
  { id: "ha-meem", name: "Ha-Meem Group", category: "conglomerates", kind: "company", url: "https://www.hameemgroup.net/career.php", domain: "hameemgroup.net", description: "Major industrial and apparel conglomerate", aliases: ["ha-meem"] },
  { id: "bsrm", name: "BSRM Group", category: "conglomerates", kind: "company", url: "https://www.bsrm.com/careers/", domain: "bsrm.com", description: "Leading steel manufacturer in Bangladesh", aliases: ["bsrm"] },
  { id: "ksrm", name: "KSRM Group", category: "conglomerates", kind: "company", url: "https://ksrm.com.bd/career", domain: "ksrm.com.bd", description: "Major steel, shipping and industrial group", aliases: ["ksrm"] },
  { id: "united-group", name: "United Group", category: "conglomerates", kind: "company", url: "https://www.united.com.bd/career", domain: "united.com.bd", description: "Power, healthcare, real estate and education group", aliases: ["united group"] },

  // ── Consulting, Audit & Advisory ───────────────────────────────────────────
  { id: "ey-bd", name: "EY Bangladesh", category: "consulting", kind: "company", url: "https://www.ey.com/en_gl/careers", domain: "ey.com", description: "Global consulting, audit and tech advisory firm", aliases: ["ernst & young", "ey bangladesh"] },
  { id: "kpmg-bd", name: "KPMG Bangladesh", category: "consulting", kind: "company", url: "https://kpmg.com/bd/en/home/careers.html", domain: "kpmg.com", description: "Audit, tax and advisory firm in Bangladesh", aliases: ["kpmg"] },
  { id: "deloitte-bd", name: "Deloitte Bangladesh", category: "consulting", kind: "company", url: "https://www2.deloitte.com/global/en/careers.html", domain: "deloitte.com", description: "Consulting, risk and technology advisory firm", aliases: ["deloitte"] },
  { id: "pwc-bd", name: "PwC Bangladesh", category: "consulting", kind: "company", url: "https://www.pwc.com/bd/en/careers.html", domain: "pwc.com", description: "Global assurance, tax and advisory network", aliases: ["pwc"] },
  { id: "lightcastle", name: "LightCastle Partners", category: "consulting", kind: "company", url: "https://www.lightcastlebd.com/careers/", domain: "lightcastlebd.com", description: "Management consulting & market research firm in Dhaka", aliases: ["lightcastle"] },
  { id: "a-qasem", name: "A. Qasem & Co. (EY Member)", category: "consulting", kind: "company", url: "https://aqcbd.com/career/", domain: "aqcbd.com", description: "Top chartered accountancy and advisory firm", aliases: ["a. qasem"] },
  { id: "hoda-vasi", name: "Hoda Vasi Chowdhury", category: "consulting", kind: "company", url: "https://hodavasi.com/career/", domain: "hodavasi.com", description: "Leading audit, tax and consulting firm in BD", aliases: ["hoda vasi"] },

  // ── Startups & E-commerce ──────────────────────────────────────────────────
  { id: "chaldal", name: "Chaldal", category: "startups_ecom", kind: "company", url: "https://chaldal.com/t/Careers", domain: "chaldal.com", description: "Online grocery and logistics technology platform", aliases: ["chaldal"] },
  { id: "pathao", name: "Pathao", category: "startups_ecom", kind: "company", url: "https://pathao.com/careers/", domain: "pathao.com", description: "Mobility, delivery and digital services platform", aliases: ["pathao"] },
  { id: "shopup", name: "ShopUp", category: "startups_ecom", kind: "company", url: "https://shopup.org/careers", domain: "shopup.org", description: "Full-stack B2B commerce and supply-chain platform", aliases: ["shopup"] },
  { id: "daraz", name: "Daraz (Alibaba Group)", category: "startups_ecom", kind: "company", url: "https://careers.daraz.com/", domain: "daraz.com", description: "South Asia's leading e-commerce marketplace", aliases: ["daraz"] },
  { id: "arogga", name: "Arogga", category: "startups_ecom", kind: "company", url: "https://www.arogga.com/jobs", domain: "arogga.com", description: "Digital healthcare and pharmacy platform", aliases: ["arogga"] },
  { id: "10ms", name: "10 Minute School", category: "startups_ecom", kind: "company", url: "https://10minuteschool.com/jobs", domain: "10minuteschool.com", description: "Largest edtech platform in Bangladesh", aliases: ["10 minute school", "10ms"] },
  { id: "shikho", name: "Shikho", category: "startups_ecom", kind: "company", url: "https://shikho.com/careers", domain: "shikho.com", description: "Digital education startup in Bangladesh", aliases: ["shikho"] },
  { id: "sharetrip", name: "ShareTrip", category: "startups_ecom", kind: "company", url: "https://sharetrip.net/career", domain: "sharetrip.net", description: "Leading online travel platform in Bangladesh", aliases: ["sharetrip"] },
  { id: "gozayaan", name: "GoZayaan", category: "startups_ecom", kind: "company", url: "https://gozayaan.com/career", domain: "gozayaan.com", description: "Travel tech platform from Bangladesh", aliases: ["gozayaan"] },
  { id: "sheba", name: "Sheba Platform", category: "startups_ecom", kind: "company", url: "https://www.shebapay.xyz/career", domain: "shebapay.xyz", description: "SME tech, services and digital payments startup", aliases: ["sheba.xyz", "sheba platform"] },
  { id: "truck-lagbe", name: "Truck Lagbe", category: "startups_ecom", kind: "company", url: "https://trucklagbe.com/career", domain: "trucklagbe.com", description: "Logistics and freight tech startup", aliases: ["truck lagbe"] },
  { id: "foodpanda-bd", name: "foodpanda Bangladesh", category: "startups_ecom", kind: "company", url: "https://careers.foodpanda.com/", domain: "foodpanda.com", description: "On-demand delivery and quick-commerce platform", aliases: ["foodpanda"] },
  { id: "rokomari", name: "Rokomari.com", category: "startups_ecom", kind: "company", url: "https://www.rokomari.com/career", domain: "rokomari.com", description: "Online bookstore and e-commerce marketplace", aliases: ["rokomari"] },
  { id: "bikroy", name: "Bikroy (Saltside)", category: "startups_ecom", kind: "company", url: "https://bikroy.com/en/jobs", domain: "bikroy.com", description: "Online classifieds marketplace in Bangladesh", aliases: ["bikroy", "saltside"] },
  { id: "redx", name: "RedX Logistics", category: "startups_ecom", kind: "company", url: "https://redx.com.bd/", domain: "redx.com.bd", description: "Tech-enabled parcel delivery network", aliases: ["redx"] },

  // ── Global Tech & AI Labs ──────────────────────────────────────────────────
  { id: "scale-ai", name: "Scale AI", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/scaleai", domain: "boards.greenhouse.io", description: "AI data foundry and evaluation platform", aliases: ["scale ai", "scaleai"] },
  { id: "openai", name: "OpenAI", category: "global_ai", kind: "company", url: "https://openai.com/careers/", domain: "openai.com", description: "Frontier AI research lab behind GPT models", aliases: ["openai"] },
  { id: "anthropic", name: "Anthropic", category: "global_ai", kind: "company", url: "https://jobs.lever.co/anthropic", domain: "jobs.lever.co", description: "AI safety and research lab behind Claude", aliases: ["anthropic"] },
  { id: "huggingface", name: "Hugging Face", category: "global_ai", kind: "company", url: "https://apply.workable.com/huggingface/", domain: "huggingface.co", description: "Open-source ML models, datasets and tooling hub", aliases: ["hugging face", "huggingface"] },
  { id: "vercel", name: "Vercel", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/vercel", domain: "boards.greenhouse.io", description: "Cloud platform behind Next.js and frontend infrastructure", aliases: ["vercel"] },
  { id: "elevenlabs", name: "ElevenLabs", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/elevenlabs", domain: "boards.greenhouse.io", description: "Voice AI research and audio platform", aliases: ["elevenlabs"] },
  { id: "wandb", name: "Weights & Biases", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/wandb", domain: "boards.greenhouse.io", description: "ML experiment tracking and LLM evaluation tooling", aliases: ["weights & biases", "wandb"] },
  { id: "automattic", name: "Automattic", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/automattic", domain: "boards.greenhouse.io", description: "Distributed remote company behind WordPress.com", aliases: ["automattic"] },
  { id: "gitlab", name: "GitLab", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/gitlab", domain: "boards.greenhouse.io", description: "All-remote DevSecOps platform", aliases: ["gitlab"] },
  { id: "canonical", name: "Canonical", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/canonical", domain: "boards.greenhouse.io", description: "Remote-first company behind Ubuntu", aliases: ["canonical"] },
  { id: "docker", name: "Docker", category: "global_ai", kind: "company", url: "https://boards.greenhouse.io/docker", domain: "boards.greenhouse.io", description: "Container and developer tooling platform", aliases: ["docker"] },
  { id: "palantir", name: "Palantir Technologies", category: "global_ai", kind: "company", url: "https://jobs.lever.co/palantir", domain: "jobs.lever.co", description: "Data integration and enterprise AI software", aliases: ["palantir"] },
  { id: "linear", name: "Linear", category: "global_ai", kind: "company", url: "https://jobs.lever.co/linear", domain: "jobs.lever.co", description: "Product development and issue tracking software", aliases: ["linear"] },
  { id: "supabase", name: "Supabase", category: "global_ai", kind: "company", url: "https://jobs.lever.co/supabase", domain: "jobs.lever.co", description: "Open-source Postgres developer platform", aliases: ["supabase"] },
  { id: "cloudflare", name: "Cloudflare", category: "global_ai", kind: "company", url: "https://www.cloudflare.com/careers/", domain: "cloudflare.com", description: "Edge computing, networking and AI Workers platform", aliases: ["cloudflare"] },
  { id: "stripe", name: "Stripe", category: "global_ai", kind: "company", url: "https://stripe.com/jobs", domain: "stripe.com", description: "Global internet payments infrastructure", aliases: ["stripe"] },
  { id: "datadog", name: "Datadog", category: "global_ai", kind: "company", url: "https://careers.datadoghq.com/", domain: "datadoghq.com", description: "Cloud observability and monitoring platform", aliases: ["datadog"] },
  { id: "cohere", name: "Cohere", category: "global_ai", kind: "company", url: "https://cohere.com/careers", domain: "cohere.com", description: "Enterprise LLM and retrieval AI company", aliases: ["cohere"] },
  { id: "mistral", name: "Mistral AI", category: "global_ai", kind: "company", url: "https://mistral.ai/careers", domain: "mistral.ai", description: "Open-weight frontier AI lab", aliases: ["mistral"] },
];

const EXTRA_PLATFORMS: DirectoryEntry[] = [
  { id: "plat-bdjobs", name: "Bdjobs", category: "platforms", kind: "platform", url: "https://jobs.bdjobs.com/", domain: "bdjobs.com", description: "Largest job portal in Bangladesh", aliases: ["bdjobs"], sourceMatch: "bdjobs" },
  { id: "plat-teletalk", name: "Teletalk AllJobs", category: "platforms", kind: "platform", url: "https://alljobs.teletalk.com.bd/", domain: "alljobs.teletalk.com.bd", description: "Official Bangladesh government & public recruitment portal", aliases: ["teletalk"], sourceMatch: "teletalk" },
  { id: "plat-bb-erecruit", name: "Bangladesh Bank eRecruitment", category: "platforms", kind: "platform", url: "https://erecruitment.bb.org.bd/", domain: "erecruitment.bb.org.bd", description: "Central bank & state-owned bank recruitment portal", aliases: ["erecruitment.bb"], sourceMatch: "bangladesh bank" },
  { id: "plat-chakri", name: "Chakri.com", category: "platforms", kind: "platform", url: "https://www.chakri.com/", domain: "chakri.com", description: "Bangladesh career portal", aliases: ["chakri"], sourceMatch: "chakri" },
  { id: "plat-bdtechjobs", name: "BDTechJobs", category: "platforms", kind: "platform", url: "https://bdtechjobs.com/", domain: "bdtechjobs.com", description: "Tech-focused job board in Bangladesh", aliases: ["bdtechjobs"], sourceMatch: "bdtechjobs" },
];

const PLATFORM_ENTRIES: DirectoryEntry[] = [
  ...EXTRA_PLATFORMS,
  ...DEFAULT_JOB_SOURCES.filter((s) => s.domain !== "*").map((s) => ({
    id: s.id,
    name: s.name,
    category: "platforms" as CompanyCategoryId,
    kind: "platform" as const,
    url: `https://${s.domain}`,
    domain: s.domain,
    description: s.description || `${s.category} source`,
    aliases: [s.name.toLowerCase(), s.domain.toLowerCase()],
    sourceMatch: s.name.toLowerCase(),
  })),
];

export const DIRECTORY_ENTRIES: DirectoryEntry[] = [...CURATED_COMPANIES, ...PLATFORM_ENTRIES];

/** Best-effort sector classifier for employers discovered dynamically in the database. */
export function inferCategoryForCompany(name: string, sampleSource = ""): CompanyCategoryId {
  const n = name.toLowerCase();
  const s = sampleSource.toLowerCase();
  if (/\bbank\b|\bbanking\b|ব্যাংক/.test(n)) return "banks";
  if (/\b(?:fintech|payments?|wallet|finance|leasing|securities|insurance|capital|credit)\b/.test(n)) return "fintech_nbfi";
  if (/\b(?:pharma|pharmaceutical|hospital|clinic|medical|healthcare|biotech|diagnostics|labs?\b.*health|health)\b/.test(n)) return "pharma";
  if (/\b(?:ngo|foundation|trust|unicef|undp|unhcr|unfpa|who\b|wfp|iom\b|ilo\b|oxfam|care\b|world vision|save the children|actionaid|wateraid|mission|charity|relief|humanitarian|development|microfinance)\b/.test(n)) return "ngos";
  if (/\b(?:telecom|mobile|wireless|internet|broadband|fiber|isp\b|network operator|communications?)\b/.test(n)) return "telecom";
  if (/\b(?:consult|advisory|audit|chartered|accountants?|partners?|associates?)\b/.test(n)) return "consulting";
  if (/\b(?:ai\b|a\.i\.|ml\b|data|analytics|machine learning|neural|llm|deep learning|intelligence|quantum)\b/.test(n)) {
    return /bangladesh|bd\b|dhaka|bdjobs/.test(`${n} ${s}`) ? "bd_ai_data" : "global_ai";
  }
  if (/\b(?:software|technologies|technology|tech\b|systems?|digital|solutions?|cloud|cyber|it\b|ict\b|infotech|soft|dev\b|apps?|code|labs?)\b/.test(n)) {
    return /bangladesh|bd\b|dhaka|bdjobs/.test(`${n} ${s}`) ? "bd_software" : "global_ai";
  }
  if (/\b(?:group|industries|industrial|steel|cement|textiles?|garments?|apparel|knit|spinning|mills?|manufacturing|holdings?)\b/.test(n)) return "conglomerates";
  if (/\b(?:commerce|mart|shop|store|delivery|logistics|express|travel|edtech|academy|school|marketplace|food)\b/.test(n)) return "startups_ecom";
  return "other";
}

export function slugifyCompany(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

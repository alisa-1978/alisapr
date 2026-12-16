import { industries, type IndustrySlug } from "./industries";

export type SectorSlug = "corporate" | "consumer-lifestyle" | "business-finance" | "healthcare" | "trade-technology";

/** `logo` is missing for brands whose logo file hasn't been supplied yet; they show as a name tile. */
export type Client = { name: string; logo?: string; industry: IndustrySlug; sector: SectorSlug; featured?: boolean };

const sectorOf = (i: IndustrySlug) => industries.find((x) => x.slug === i)!.sector;
const c = (name: string, logo: string | null, industry: IndustrySlug, featured = false): Client => ({
  name,
  logo: logo ? `/images/clients/${logo}.webp` : undefined,
  industry,
  sector: sectorOf(industry),
  featured,
});

export const clients: Client[] = [
  // Featured (homepage strip first)
  c("Samsung", "samsung", "consumer-electronics", true),
  c("Huawei", "huawei", "consumer-electronics", true),
  c("Herman Miller", "herman-miller", "design-architecture", true),
  c("MillerKnoll", "millerknoll", "design-architecture", true),
  c("Collinson Group", "collinson", "loyalty-rewards", true),
  c("Priority Pass", "priority-pass", "travel-aviation", true),
  c("Burjeel Hospital", "burjeel", "healthcare", true),
  c("Arab Fashion Week", "arab-fashion-week", "fashion-beauty", true),
  c("TCL", "tcl", "consumer-electronics", true),
  c("Midea", "midea", "consumer-electronics", true),
  c("JETRO", "jetro", "government-non-profit", true),
  c("YouGotaGift", "yougotagift", "loyalty-rewards", true),
  c("VPS Healthcare", "vps-healthcare", "healthcare", true),
  c("Digital Turbine", "digital-turbine", "consumer-electronics", true),
  c("Meridian", "meridian", "lifestyle-hospitality", true),
  c("Sumo Sushi & Bento", "sumo-sushi-bento", "food-beverage", true),
  c("GES", "ges", "awards-events", true),
  c("Eureka Forbes", "eureka-forbes", "consumer-electronics", true),
  c("Emaar", "emaar", "real-estate", true),
  c("Lufthansa", "lufthansa", "travel-aviation", true),
  c("Swarovski", "swarovski", "fashion-beauty", true),
  c("Philips", "philips", "consumer-electronics", true),

  // Real Estate
  c("World Realty Congress", "world-realty-congress", "real-estate"),
  c("ADAAN Developments", "adaan", "real-estate"),
  c("Tuscany Real Estate", "tuscany", "real-estate"),
  c("Clédor", "cledor", "real-estate"),
  c("Tranquil Developers", "tranquil-developers", "real-estate"),
  c("iBuy Real Estate", "ibuy", "real-estate"),
  c("New System Engineering", "new-system-engineering", "real-estate"),
  c("Indigo Properties", "indigo-properties", "real-estate"),

  // Design & Architecture
  c("LoveThatDesign", "lovethatdesign", "design-architecture"),
  c("Neocasa Interiors", "neocasa-interiors", "design-architecture"),
  c("Designer's Hub – Al Shamsi Enterprises", null, "design-architecture"),

  // Fintech, Blockchain & Cryptocurrency
  c("Whish Money", "whish-money", "fintech"),
  c("BurjX", "burjx", "fintech"),
  c("Paxful", "paxful", "fintech"),
  c("Prepay Nation", "prepay-nation", "fintech"),
  c("TransCash", "transcash", "fintech"),
  c("Wall Street Exchange", null, "fintech"),
  c("Invest Bank", null, "fintech"),

  // Education
  c("University of Wollongong in Dubai", "university-of-wollongong", "education"),
  c("Dubai Scholars Private School", "dubai-scholars", "education"),
  c("Reigate Grammar School International", "reigate-grammar-school", "education"),
  c("Bright Capital Investment", "bright-capital", "education"),
  c("KITMEK", "kitmek", "education"),
  c("Royal Kids Nursery", "royal-kids-nursery", "education"),
  c("Jumeirah International Nurseries", "jumeirah-international-nurseries", "education"),
  c("Fortes Education", null, "education"),

  // Sports
  c("World Aquatics Swimming Championships Beijing 26", "world-aquatics-beijing-26", "sports"),
  c("Hamilton Aquatics", "hamilton-aquatics", "sports"),
  c("My Sports Academy", "my-sports-academy", "sports"),
  c("Dubai Schools Games", "dubai-school-games", "sports"),

  // Consumer Electronics & Technology
  c("Eros Group", "eros", "consumer-electronics"),
  c("Hitachi", "hitachi", "consumer-electronics"),
  c("Sonos", "sonos", "consumer-electronics"),
  c("BenQ", "benq", "consumer-electronics"),
  c("NetApp", "netapp", "consumer-electronics"),
  c("Eurostar", "eurostar", "consumer-electronics"),
  c("Admiral Consumer Appliances", "admiral", "consumer-electronics"),
  c("TechAccess", "techaccess", "consumer-electronics"),
  c("Middle East Fuji", "me-fuji", "consumer-electronics"),
  c("Meeram Technologies", "meeram", "consumer-electronics"),
  c("BIOS", "bios", "consumer-electronics"),
  c("Metra Group", "metra-group", "consumer-electronics"),

  // Lifestyle & Hospitality
  c("Swiss-Belhotel International", "swiss-belhotel", "lifestyle-hospitality"),
  c("Technogym", "technogym", "lifestyle-hospitality"),
  c("Durex", "durex", "lifestyle-hospitality"),
  c("BIC", "bic", "lifestyle-hospitality"),
  c("Vichy", "vichy", "lifestyle-hospitality"),
  c("Pet Corner", "pet-corner", "lifestyle-hospitality"),
  c("Thonon", null, "lifestyle-hospitality"),

  // Travel & Aviation
  c("Lufthansa Technik", "lufthansa-technik", "travel-aviation"),
  c("Cathay Pacific", "cathay-pacific", "travel-aviation"),
  c("Singapore Airlines", "singapore-airlines", "travel-aviation"),
  c("German National Tourist Board", "german-national-tourist-board", "travel-aviation"),

  // Fashion & Beauty
  c("Estée Lauder", "estee-lauder", "fashion-beauty"),
  c("Clinique", "clinique", "fashion-beauty"),
  c("Crocs", "crocs", "fashion-beauty"),
  c("FitFlop", "fitflop", "fashion-beauty"),
  c("BaByliss", "babyliss", "fashion-beauty"),
  c("Scholl", null, "fashion-beauty"),
  c("Allukas Jewellery", null, "fashion-beauty"),
  c("RedTag", null, "fashion-beauty"),

  // Food & Beverage
  c("The Coffee Club", "the-coffee-club", "food-beverage"),
  c("KOBEYa", "kobeya", "food-beverage"),
  c("Bar Baar", "bar-baar", "food-beverage"),
  c("Pahadi", "pahadi", "food-beverage"),
  c("The Permit Room", "the-permit-room", "food-beverage"),
  c("Bavarian Beerhouse", "bavarian-beerhouse", "food-beverage"),
  c("Chilly Date", "chilly-date", "food-beverage"),

  // Healthcare
  c("Medeor Hospital Dubai", "medeor-dubai", "healthcare"),
  c("Medeor Hospital Al Ain", "medeor-al-ain", "healthcare"),
  c("NMC Royal Medical Centre", "nmc-royal-medical-centre", "healthcare"),
  c("Bareen International Hospital", "bareen-hospital", "healthcare"),
  c("Adam Vital Hospital", "adam-vital-hospital", "healthcare"),
  c("Emirates Hospital", "emirates-hospital", "healthcare"),
  c("CosmeSurge", "cosmesurge", "healthcare"),
  c("Wissner-Bosserhoff", "wissner-bosserhoff", "healthcare"),
  c("LifePharma", "lifepharma", "healthcare"),
  c("Life Dx", "life-dx", "healthcare"),
  c("Neck Doctor", "neck-doctor", "healthcare"),
  c("Welcare Hospital", "welcare-hospital", "healthcare"),
  c("Belhoul Speciality Hospital", null, "healthcare"),
  c("LINET Group", "linet", "healthcare"),

  // Retail
  c("Lals Group", "lals-group", "retail"),
  c("Carter's", "carters", "retail"),
  c("Daiso Japan", "daiso", "retail"),
  c("Intercoil", "intercoil", "retail"),
  c("Arabian Centre", "arabian-centre", "retail"),
  c("Lamcy Plaza", "lamcy-plaza", "retail"),

  // Loyalty & Rewards
  c("Loylogic", "loylogic", "loyalty-rewards"),
  c("Loyyal", "loyyal", "loyalty-rewards"),
  c("Loyalty & Reward Co", "loyalty-reward-co", "loyalty-rewards"),
  c("Novus Loyalty", "novus-loyalty", "loyalty-rewards"),

  // Motoring · Oil & Gas · Telecommunications · Sustainability
  c("V-KOOL", "v-kool", "motoring"),
  c("Veedol", "veedol", "oil-gas"),
  c("Telephony", "telephony", "telecommunications"),
  c("Society of Sustainability & Green Materials", "ssgm", "sustainability"),

  // Government & Non-Profit
  c("Human Appeal International", "human-appeal-international", "government-non-profit"),
  c("Expo 2020 Singapore Pavilion", "expo-2020-singapore", "government-non-profit"),
  c("Emirates Foundation", "emirates-foundation", "government-non-profit"),

  // Awards & Industry Events
  c("Employee Happiness Awards", "employee-happiness-awards", "awards-events"),
  c("Business Frontier Leadership Conclave & Awards", "business-frontier", "awards-events"),
  c("MMA MENA", "mma", "awards-events"),
  c("Eventyst Global", "eventyst", "awards-events"),
];

export const featuredClients = clients.filter((x) => x.featured);
/** Brands with a logo file, for logo strips. */
export const logoClients = clients.filter((x) => x.logo);

const gen = (name) => `/images/${name}-1200.webp`;
const stock = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;

export const PHONE_DISPLAY = "+61 474 088 085";
export const PHONE_HREF = "tel:+61474088085";
export const EMAIL = "elorahealth1@gmail.com";

export const IMG = {
  servicesHero: gen("servicesHero"),
  dailyLiving: gen("dailyLiving"),
  personalCare: gen("personalCare"),
  coordination: gen("coordination"),
  sil: gen("sil"),
  nursing: gen("nursing"),
  planManagement: gen("planManagement"),
  dvaHome: gen("dvaHome"),
  dvaCommunity: gen("dvaCommunity"),
  dvaEnquiries: gen("dvaEnquiries"),
  community: stock("1778506200867-5fe7380cbc4c"),
  dvaNursing: stock("1758691462321-9b6c98c40f7e"),
  safeHands: stock("1773227055624-07b515ba87c5"),
  kindHearts: stock("1765896387377-e293914d1e69"),
  belonging: stock("1764173039543-f9f197744e1b"),
  reception: stock("1484863137850-59afcfe05386"),
  gumtrees: stock("1609998277445-c238f9d1d024"),
  garden: stock("1756312177475-eb9a92b6dc4f"),
};

export const NDIS = [
  { slug: "daily-living-support", name: "Daily Living Support", text: "Assistance with everyday routines and activities at home.", img: IMG.dailyLiving },
  { slug: "personal-care", name: "Personal Care", text: "Respectful support with personal routines, comfort and dignity.", img: IMG.personalCare },
  { slug: "community-participation", name: "Community Participation", text: "Support to enjoy activities, build connections and participate in the community.", img: IMG.community },
  { slug: "support-coordination", name: "Support Coordination", text: "Help to understand and connect with appropriate supports.", img: IMG.coordination },
  { slug: "supported-independent-living", name: "Supported Independent Living (SIL)", text: "Assistance with daily life at home, building skills and confidence.", img: IMG.sil },
  { slug: "nursing-and-clinical-care", name: "Nursing and Clinical Care", text: "Professional nursing support focused on individual health needs.", img: IMG.nursing },
  { slug: "plan-management", name: "Plan Management", text: "Assistance with eligible plan budgets, invoices and funding administration.", img: IMG.planManagement },
];

export const DVA = [
  { slug: "in-home-support", name: "In-Home Support", text: "Assistance with everyday activities to support comfort and independence at home.", img: IMG.dvaHome },
  { slug: "nursing-and-clinical-care", name: "Nursing and Clinical Care", text: "Nursing support based on individual health needs and relevant care arrangements.", img: IMG.dvaNursing },
  { slug: "community-support", name: "Community Support", text: "Support to stay connected with the community and enjoy meaningful activities.", img: IMG.dvaCommunity },
  { slug: "care-and-support-enquiries", name: "Care and Support Enquiries", text: "Guidance about potential support options and the relevant eligibility and referral process.", img: IMG.dvaEnquiries },
];

export const ABOUT_LINKS = [
  { name: "The Meaning Behind Our Name", to: "/about#meaning" },
  { name: "Our Values", to: "/about#values" },
  { name: "Why Choose Elora Health?", to: "/about#why" },
];

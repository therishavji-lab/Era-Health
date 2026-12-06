const gen = (hash) => `https://static.prod-images.emergentagent.com/jobs/60932b8f-adbd-4c5c-be21-f3907561f9de/images/${hash}.jpeg`;
const stock = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;

export const PHONE_DISPLAY = "+61 474 088 085";
export const PHONE_HREF = "tel:+61474088085";
export const EMAIL = "elorahealth1@gmail.com";

export const IMG = {
  servicesHero: gen("526b801149c5458a7b62bedc64cc77aa73d1fea0a05d136c151188de914c5ed6"),
  dailyLiving: gen("74f19c670260192f6a40654471be001b24c456164821ca7abdc193023a6f58da"),
  personalCare: gen("db28a7875f9c461b339dac89c94df4cb5f783f15402abdb55362bc0d01f7f86b"),
  coordination: gen("c807924556e7bd0e3d1c79848f101873b571844505b0a53bff44be5338415e6a"),
  sil: gen("e259f7563b060bf4778f6f9bb35e3c8bbcff8c6d87221fd824a1e18123195d03"),
  nursing: gen("6b2c4f62912bc0e126557799040de4fd7e255ee378016010896435540fbcb3b6"),
  planManagement: gen("3f36d561d85b99c050de5e7a1ac9e22cb8e8c868c9fdd42e60a5dafed8f05b38"),
  dvaHome: gen("69e81ccdbd8d13346b1bf40c186b4d34a226e523deec8f46e137b6b726d84b23"),
  dvaCommunity: gen("14fb4ad375f141893af4fcd1e97214db2a22e432f5e8d7a45cf551951c312da7"),
  dvaEnquiries: gen("755dd7585b5a86232ba1abf792cdadfd9c6acdac842dbac7282d9ac7cdcfb42d"),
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

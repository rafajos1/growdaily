import { SITE_URL } from "./seo";

/** The person behind GrowDaily, credited on the About page and as the author of the Learn guides. */
export const AUTHOR = {
  name: "Rafael",
  path: "/about",
  schema: {
    "@type": "Person",
    name: "Rafael Abreu",
    url: `${SITE_URL}/about`,
    jobTitle: "Founder, GrowDaily",
    description: "Fractional AI and agile delivery leader. Former Director of Technical Delivery, SAFe 6 certified, with extensive experience leading complex data platform and enterprise AI programs. Former pastor of 14 years.",
    knowsAbout: ["Agile delivery", "Scaled Agile Framework (SAFe)", "AI delivery", "AI agents", "Program management", "Data platforms", "AI governance", "Generative AI", "Technology and faith"],
  },
} as const;

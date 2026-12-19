import type { Metadata } from "next";
import { ogImage, pageMetadata, SITE_NAME, SITE_URL } from "../lib/seo";
import { JsonLd } from "./components/JsonLd";
import { AUTHOR } from "../lib/author";
import { HomePage } from "./HomePage";

export const metadata: Metadata = pageMetadata({
  title: "GrowDaily: Fractional AI & Agile Delivery Leadership",
  description: "Embed executive SAFe and AI delivery leadership without the full-time overhead. A fractional delivery lead on a monthly retainer, or an interim lead to get one stalled AI or software launch over the line.",
  path: "/",
  image: ogImage("Scale Agile. Accelerate AI. Fractionally.", "Fractional AI and agile delivery leadership"),
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, description: "Fractional AI and agile delivery leadership.", founder: AUTHOR.schema },
            { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: SITE_NAME, url: SITE_URL, publisher: { "@id": `${SITE_URL}/#org` }, inLanguage: "en-US" },
          ],
        }}
      />
      <HomePage />
    </>
  );
}

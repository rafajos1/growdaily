import { ServicePageView, serviceMetadata, servicePage } from "../ServicePageView";

const page = servicePage("ai-readiness-check");
export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePageView page={page} />;
}

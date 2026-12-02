import { ServicePageView, serviceMetadata, servicePage } from "../ServicePageView";

const page = servicePage("spreadsheet-to-dashboard-sprint");
export const metadata = serviceMetadata(page);

export default function Page() {
  return <ServicePageView page={page} />;
}

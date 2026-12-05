import { ReportStatus } from "./status";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function RoastNotFound() {
  return (
    <>
      <SiteHeader />
      <ReportStatus
        title="Roast not found"
        message="Check that the report link is complete, or start a new roast."
      />
      <SiteFooter />
    </>
  );
}

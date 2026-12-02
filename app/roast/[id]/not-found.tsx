import { ReportStatus } from "./status";

export default function RoastNotFound() {
  return (
    <ReportStatus
      title="Roast not found"
      message="Check that the report link is complete, or start a new roast."
    />
  );
}

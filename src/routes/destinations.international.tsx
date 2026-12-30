import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { DestinationIndex } from "@/components/travel-pages";
export const Route = createFileRoute("/destinations/international")({
  head: () => ({meta:[{title:"International destinations | CLOUD SEVEN VACATIONS"},{name:"description",content:"Explore destinations across the world with Cloud Seven Vacations."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><DestinationIndex region="international"/> </SiteLayout> }

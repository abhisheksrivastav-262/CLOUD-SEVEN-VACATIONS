import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { DestinationIndex } from "@/components/travel-pages";
export const Route = createFileRoute("/destinations/domestic")({
  head: () => ({meta:[{title:"Indian destinations | CLOUD SEVEN VACATIONS"},{name:"description",content:"Discover hill stations, beaches and heritage cities across India."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><DestinationIndex region="domestic"/> </SiteLayout> }

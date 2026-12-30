import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { ServicesPage } from "@/components/travel-pages";
export const Route = createFileRoute("/services")({
  head: () => ({meta:[{title:"Travel services | CLOUD SEVEN VACATIONS"},{name:"description",content:"Explore tours, hotel assistance and personalized travel planning."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><ServicesPage/> </SiteLayout> }

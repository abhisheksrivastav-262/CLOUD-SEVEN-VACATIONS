import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { ContactPage } from "@/components/travel-pages";
export const Route = createFileRoute("/contact")({
  head: () => ({meta:[{title:"Contact us | CLOUD SEVEN VACATIONS"},{name:"description",content:"Contact Cloud Seven Vacations in Ghaziabad for travel planning."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><ContactPage/> </SiteLayout> }

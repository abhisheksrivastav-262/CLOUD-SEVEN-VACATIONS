import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { AboutPage } from "@/components/travel-pages";
export const Route = createFileRoute("/about")({
  head: () => ({meta:[{title:"About us | CLOUD SEVEN VACATIONS"},{name:"description",content:"Meet Cloud Seven Vacations and our approach to travel planning."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><AboutPage/> </SiteLayout> }

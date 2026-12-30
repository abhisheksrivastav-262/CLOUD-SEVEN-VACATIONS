import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { HomePage } from "@/components/travel-pages";
export const Route = createFileRoute("/")({
  head: () => ({meta:[{title:"Explore the world with us | CLOUD SEVEN VACATIONS"},{name:"description",content:"Plan domestic and international holidays with Cloud Seven Vacations."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><HomePage/></SiteLayout> }

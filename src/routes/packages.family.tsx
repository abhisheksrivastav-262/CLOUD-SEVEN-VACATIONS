import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PackageIndex } from "@/components/travel-pages";
export const Route = createFileRoute("/packages/family")({
  head: () => ({meta:[{title:"Family holiday packages | CLOUD SEVEN VACATIONS"},{name:"description",content:"Discover family holiday ideas and plan your next getaway."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><PackageIndex type="Family"/> </SiteLayout> }

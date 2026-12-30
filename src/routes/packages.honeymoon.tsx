import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PackageIndex } from "@/components/travel-pages";
export const Route = createFileRoute("/packages/honeymoon")({
  head: () => ({meta:[{title:"Honeymoon packages | CLOUD SEVEN VACATIONS"},{name:"description",content:"Explore romantic holiday ideas tailored to your preferences."}]}),
  
  component: Page,
});
function Page() { return <SiteLayout><PackageIndex type="Honeymoon"/> </SiteLayout> }

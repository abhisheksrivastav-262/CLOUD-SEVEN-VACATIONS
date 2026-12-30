import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PackageIndex } from "@/components/travel-pages";
export const Route = createFileRoute("/packages")({
  head: () => ({meta:[{title:"Holiday packages | CLOUD SEVEN VACATIONS"},{name:"description",content:"Explore suggested holiday journeys and request a personalized quote."}]}),
  
  component: Page,
});
function Page() { const path=useRouterState({select:s=>s.location.pathname}); if(path.replace(/\/$/,"")!=="/packages") return <Outlet/>; return <SiteLayout><PackageIndex/> </SiteLayout> }

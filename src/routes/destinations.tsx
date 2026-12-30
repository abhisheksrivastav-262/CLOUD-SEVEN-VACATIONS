import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { DestinationIndex } from "@/components/travel-pages";
export const Route = createFileRoute("/destinations")({
  head: () => ({meta:[{title:"All destinations | CLOUD SEVEN VACATIONS"},{name:"description",content:"Discover Indian and international travel destinations."}]}),
  
  component: Page,
});
function Page() { const path=useRouterState({select:s=>s.location.pathname}); if(path.replace(/\/$/,"")!=="/destinations") return <Outlet/>; return <SiteLayout><DestinationIndex/> </SiteLayout> }

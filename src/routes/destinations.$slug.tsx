import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { DestinationDetail } from "@/components/travel-pages";
import { destinations } from "@/lib/travel-data";
export const Route = createFileRoute("/destinations/$slug")({
  loader: ({params}) => {
    const item=destinations.find(x=>x.slug===params.slug);
    if(!item) throw notFound();
    return item;
  },
  head: ({loaderData}) => ({meta:[{title:`${loaderData?.name || "Travel"} | CLOUD SEVEN VACATIONS`},{name:"description",content:loaderData?.intro} ]}),
  component: Page,
});
function Page() { const {slug}=Route.useParams(); return <SiteLayout><DestinationDetail slug={slug}/></SiteLayout> }

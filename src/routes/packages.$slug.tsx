import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PackageDetail } from "@/components/travel-pages";
import { packages } from "@/lib/travel-data";
export const Route = createFileRoute("/packages/$slug")({
  loader: ({params}) => {
    const item=packages.find(x=>x.slug===params.slug);
    if(!item) throw notFound();
    return item;
  },
  head: ({loaderData}) => ({meta:[{title:`${loaderData?.title || "Travel"} | CLOUD SEVEN VACATIONS`},{name:"description",content:"Explore this suggested holiday and request a quote."} ]}),
  component: Page,
});
function Page() { const {slug}=Route.useParams(); return <SiteLayout><PackageDetail slug={slug}/></SiteLayout> }

import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { EnquiryForm } from "@/components/enquiry-form";
import { packages } from "@/lib/travel-data";
export const Route=createFileRoute("/enquiry")({
  validateSearch: (search: Record<string, unknown>): {destination:string;type:string;package?:string;travellers?:number} => ({
    destination:typeof search["destination"]==="string"?search["destination"]:"",
    type:typeof search["type"]==="string"?search["type"]:"",
    ...(typeof search["package"]==="string"?{package:search["package"]}:{}),
    ...(Number.isInteger(Number(search["travellers"])) && Number(search["travellers"])>=1 && Number(search["travellers"])<=100?{travellers:Number(search["travellers"])}:{}),
  }),
  head:()=>({meta:[{title:"Travel enquiry | CLOUD SEVEN VACATIONS"},{name:"description",content:"Share your travel preferences and request a personalized holiday quote."}]}),
  component: Page,
});
function Page(){
  const search=Route.useSearch();
  const packageInfo=packages.find(p=>p.slug===search.package);
  return <SiteLayout><EnquiryForm key={JSON.stringify(search)} initialDestination={packageInfo?.destination||search.destination}
    initialType={search.type} {...(packageInfo?{packageInfo}:{})} {...(search.travellers?{initialTravellers:search.travellers}:{})}/></SiteLayout>
}

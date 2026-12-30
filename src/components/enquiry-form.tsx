import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { submitTravelEnquiry } from "@/lib/travel-enquiries.functions";
import { destinations, travelTypes } from "@/lib/travel-data";
import { enquiryWhatsAppUrl } from "@/lib/enquiry-message";
import { packageWhatsAppUrl, type TravelPackage } from "@/lib/holiday-packages";
import { PageHeading } from "./travel-pages";
import { BusinessContact } from "./business-contact";

export function EnquiryForm({initialDestination="",initialType="",embedded=false,packageInfo,initialTravellers}: {initialDestination?:string;initialType?:string;embedded?:boolean;packageInfo?:TravelPackage;initialTravellers?:number}) {
  const save=useServerFn(submitTravelEnquiry);
  const [state,setState]=useState<"idle"|"loading"|"success"|"handoff">("idle");
  const [url,setUrl]=useState("");
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(state==="loading") return;
    const form=event.currentTarget;
    const f=new FormData(form);
    const get=(key:string)=>String(f.get(key)||"").trim();
    const requestedDuration=get("requestedDuration");
    const message=get("message");
    const durationRequest=requestedDuration?`Please make it ${requestedDuration.replace(/[.!?]+$/, "")}.`:"";
    const data={name:get("name"),phone:get("phone"),email:get("email"),destination:get("destination"),
      travelDate:get("date"),travellers:Number(get("travellers")),travelType:get("type"),message:[message,durationRequest].filter(Boolean).join("\n"),trap:get("website")};
    const details=[`Name: ${data.name}`,`Mobile: ${data.phone}`,`Email: ${data.email}`,
      `Destination: ${data.destination}`,`Travel date: ${data.travelDate}`,`Travel type: ${data.travelType}`,`Message: ${message}`].join("\n");
    const handoff=packageInfo?packageWhatsAppUrl(packageInfo,data.travellers,details,requestedDuration):enquiryWhatsAppUrl(data);
    setUrl(handoff);
    setState("loading");
    // Open during the submit gesture so browsers can allow the new tab.
    window.open(handoff,"_blank","noopener,noreferrer");
    try {
      const result=await save({data});
      setState(result.ok?"success":"handoff");
    } catch {
      setState("handoff");
    }

  }
  return <>{!embedded&&<PageHeading eyebrow="Travel enquiry" title="Plan your trip" description="Share your travel preferences and we’ll help you start planning."/>}
    <section className={embedded?"embedded-enquiry":"section wrap form-container"}><form className="enquiry-card" onSubmit={submit}>
      {packageInfo&&<div className="enquiry-package-summary"><p className="eyebrow"><span/> SELECTED PACKAGE</p>
        <h3>{packageInfo.title}</h3><p>{packageInfo.price||"Request a quote"} · {packageInfo.duration}</p></div>}
      <div className="form-grid">
        <label>Full name *<input name="name" autoComplete="name" minLength={2} maxLength={100} required/></label>
        <label>Mobile number *<input name="phone" type="tel" autoComplete="tel" pattern="[+0-9 ]{6,30}" required/></label>
        <label>Email *<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
        <label>Destination *<input name="destination" list="destinations" defaultValue={initialDestination} maxLength={120} required/><datalist id="destinations">{destinations.map(d=><option key={d.slug} value={d.name}/>)}</datalist></label>
        <label>Travel date *<input name="date" type="date" required/></label>
        <label>Number of travellers *<input name="travellers" type="number" min={packageInfo?.priceOptions?2:1} max="100" readOnly={!!packageInfo?.groupSize} defaultValue={packageInfo?.groupSize||Math.max(packageInfo?.priceOptions?2:1,initialTravellers||packageInfo?.priceOptions?.[0]?.min||1)} required/></label>
        <label>Travel type *<select name="type" defaultValue={travelTypes.includes(initialType)?initialType:""} required><option value="">Select a travel type</option>{travelTypes.map(t=><option key={t}>{t}</option>)}</select></label>
        {packageInfo&&<label className="full-field">Requested duration
          <input name="requestedDuration" type="text" maxLength={100} defaultValue={packageInfo.slug==="manali"?"4 nights / 5 days":""} placeholder="Optional, e.g. 4 nights / 5 days"/>
        </label>}
        <label className="full-field">Message *<textarea name="message" defaultValue={packageInfo?`I am interested in the ${packageInfo.title}.`:""} rows={4} maxLength={1200} required placeholder="Tell us about your plans"/></label>
      </div>
      <div hidden><input name="website" tabIndex={-1} autoComplete="off"/></div>
      <button className="btn btn-gold" disabled={state==="loading"} type="submit">{state==="loading"?"Preparing WhatsApp…":"Submit and continue to WhatsApp"}</button>
      <p className="enquiry-hint">Submitting opens WhatsApp with your details ready to send to +91 80765 96242.</p>
      <div role="status" aria-live="polite">{state!=="idle"&&url&&<div className="handoff-notice">
        <p>{state==="loading"?"WhatsApp is ready. Saving an online copy…":state==="success"?"Your enquiry was saved.":"WhatsApp is ready. The online copy could not be saved."}</p>
        <a className="btn btn-whatsapp" href={url} target="_blank" rel="noreferrer">Open WhatsApp</a>
      </div>}</div>
    </form></section></>
}

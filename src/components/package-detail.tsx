import { BusinessContact } from "./business-contact";

import { Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Users, PhoneCall } from "lucide-react";
import { useState } from "react";
import { packages } from "@/lib/travel-data";

import { EnquiryForm } from "./enquiry-form";

export function PackageDetail({slug}: {slug:string}) {
  const p=packages.find(x=>x.slug===slug);
  if(!p) throw notFound();
  return <PackageContent key={slug} slug={slug}/>;
}
function PackageContent({slug}: {slug:string}) {
  const p=packages.find(x=>x.slug===slug)!;
  const [photo,setPhoto]=useState(p.image);
  const [travellers,setTravellers]=useState(p.groupSize||p.defaultTravellers||p.priceOptions?.[0]?.min||2);
  const tier=p.priceOptions?.find(x=>travellers>=x.min);
  const photos=[p.image,...(p.gallery||[])].filter((v,i,a)=>a.indexOf(v)===i);
  const canEnquire=!p.priceOptions||!!tier;
  return <>
    <section className="detail-hero package-hero"><img src={photo} alt={p.destination}/><div className="wrap">
      <p className="eyebrow"><span/> CLOUD SEVEN VACATIONS</p><h1>{p.title}</h1>
      <p className="hero-package-price">{p.price || "Request a quote"} {p.slug==="bhutan"&&"· Double sharing"}</p>
    </div></section>
    <div className="wrap package-breadcrumb"><Link to="/packages">All packages</Link> / {p.title}</div>
    <section className="wrap package-detail-layout">
      <div className="package-content">
        <div className="package-facts"><span><CalendarDays size={18}/> {p.duration}</span><span><MapPin size={18}/> {p.ex||"EX to be confirmed"}</span>{p.groupSize&&<span><Users size={18}/> Group of {p.groupSize}</span>}</div>
        <h2>Package overview</h2><p>{p.overview||`A suggested ${p.type.toLowerCase()} journey to ${p.destination}. Discuss your preferred pace and dates with our team.`}</p>
        <h3>Highlights</h3><p>{p.highlights}</p>
        {photos.length>1&&<div className="package-gallery" aria-label="Destination photo gallery">{photos.map((src,i)=><button key={src} className={photo===src?"selected":""} onClick={()=>setPhoto(src)} aria-label={`Show ${p.destination} photo ${i+1}`} aria-pressed={photo===src}><img src={src} alt="" loading="lazy"/></button>)}</div>}
        {p.accommodation&&<><h3>Night-by-night stays</h3><ul>{p.accommodation.map(x=><li key={x}>{x}</li>)}</ul></>}
        {p.itinerary&&<><h2>Day-wise itinerary</h2><div className="itinerary-list">{p.itinerary.map((day,i)=><details key={day.title} open={i===0}><summary><span>Day {i+1}</span> {day.title}</summary><ul>{day.details.map(x=><li key={x}>{x}</li>)}</ul></details>)}</div></>}
        {p.inclusions&&<><h2>Package inclusions</h2><ul>{p.inclusions.map(x=><li key={x}>{x}</li>)}</ul></>}
        {p.exclusions&&<><h2>Package exclusions</h2><ul>{p.exclusions.map(x=><li key={x}>{x}</li>)}</ul></>}
        {!p.itinerary&&<><h3>Itinerary</h3><p>Request the full itinerary from Cloud Seven Vacations.</p></>}
        <h3>Important information</h3><ul>{(p.notes||[]).map(x=><li key={x}>{x}</li>)}<li>Final rates and availability must be confirmed with Cloud Seven Vacations.</li></ul>
        <h2 id="travel-enquiry">Travel enquiry</h2><p>Share your dates and contact details with our team.</p>
        <BusinessContact/>
        <EnquiryForm embedded packageInfo={p} initialDestination={p.destination} initialType={p.type==="Holiday"?"Customized Holiday":p.type}/>
      </div>
      <aside className="package-booking">
        <p className="eyebrow"><span/> CLOUD SEVEN VACATIONS PACKAGE</p><h3>{p.price||"Request a quote"}</h3>
        {p.slug==="bhutan"&&<p>Per person on a double-sharing basis.</p>}
        {p.groupSize&&<p>Price for a group of {p.groupSize}.</p>}
        {p.priceOptions&&<div className="price-tiers">{p.priceOptions.map(t=><div key={t.min}><strong>{t.price}</strong><small>Minimum {t.min} persons</small></div>)}<p className="offer-note">Early booking offer · Ask about current rates.</p></div>}
        <label className="traveller-select">Number of travellers
          <input type="number" min={p.priceOptions?2:1} max={100} disabled={!!p.groupSize} value={travellers} onChange={e=>setTravellers(Math.max(1,Math.min(100,Math.floor(Number(e.target.value)||1))))}/>
        </label>
        {p.priceOptions&&tier&&<p>Applicable rate · <strong>{tier.price}</strong></p>}
        {canEnquire?<Link className="btn btn-gold" to="/enquiry" search={{destination:p.destination,type:p.type==="Holiday"?"Customized Holiday":p.type,package:p.slug,travellers}}>
          {p.slug==="darjeeling-gangtok"?"Request full itinerary":"Enquire now"} <ArrowRight size={18}/></Link>:<p>Choose at least 2 travellers to see a supplied rate.</p>}
        <a className="btn btn-outline" href="tel:+918076596242"><PhoneCall size={18}/> Call +91 80765 96242</a>
        <a className="text-link" href="#travel-enquiry">Use enquiry form <ArrowRight size={15}/></a>
        <small>Final rates and availability subject to confirmation.</small>
      </aside>
    </section>
    <section className="section soft"><div className="wrap"><div className="section-title"><h2>Related <em>packages.</em></h2><Link to="/packages" className="text-link">All packages <ArrowRight size={16}/></Link></div>
      <div className="travel-grid">{packages.filter(x=>x.slug!==slug).slice(0,3).map(x=><Link className="travel-card" key={x.slug} to="/packages/$slug" params={{slug:x.slug}}><img src={x.image} alt={x.destination} loading="lazy"/><div className="tile-caption"><span><small>{x.duration}</small><strong>{x.title}</strong></span><ArrowUpRight size={18}/></div></Link>)}</div>
    </div></section>
  </>
}

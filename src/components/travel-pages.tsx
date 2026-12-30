import { WhatsAppIcon } from "./contact-icons";
import { Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Compass, Heart, MapPin, Plane, Sparkles, PhoneCall } from "lucide-react";
import { business, destinations, packages, services } from "@/lib/travel-data";

export { PackageDetail } from "./package-detail";

const heroImage = "/travel/photo-1540541338287-41700207dee6.webp";
export function PageHeading({eyebrow,title,description}: {eyebrow:string;title:string;description:string}) {
  return <section className="page-heading"><div className="wrap"><p className="eyebrow"><span/>{eyebrow}</p><h1>{title}</h1><p>{description}</p></div></section>
}
export function EnquiryLink({destination, type, children}: {destination?:string|undefined;type?:string|undefined;children?:React.ReactNode}) {
  return <Link className="btn btn-gold" to="/enquiry" search={{destination:destination||"",type:type==="Family"?"Family Vacation":type||""}}>{children||"Plan your trip"} <ArrowRight size={16}/></Link>
}
export function DestinationCards({items=destinations}: {items?:typeof destinations}) {
  return <div className="travel-grid">{items.map(d=><Link className="travel-card destination-tile" key={d.slug} to="/destinations/$slug" params={{slug:d.slug}}>
    <img src={d.image} alt={d.name} loading="lazy" decoding="async"/><div className="tile-caption"><span><small>{d.region==="international"?"International":"India"}</small><strong>{d.name}</strong></span><ArrowUpRight size={20}/></div>
  </Link>)}</div>
}
export function PackageCards({type}: {type?:string|undefined}) {
  return <div className="travel-grid package-grid">{packages.filter(p=>!type||p.type===type).map(p=><article className="travel-card package-card" key={p.slug}>
    <Link to="/packages/$slug" params={{slug:p.slug}}><img src={p.image} alt={p.destination} loading="lazy" decoding="async"/></Link>
    <div className="card-body"><p className="eyebrow"><span/>{p.type} · {p.duration}</p><h3>{p.title}</h3>
      <p>{p.overview || `A suggested ${p.type.toLowerCase()} itinerary in ${p.destination}, tailored to your preferences.`}</p>
      <p className="highlights">{p.highlights}</p>
      <small className="package-provider">CLOUD SEVEN VACATIONS</small>
      <div className="package-rate"><strong>{p.price || "Request a quote"}</strong>
        <small>EX · {p.ex||"To be confirmed"}</small>
        {p.groupSize&&<small>Group of {p.groupSize}</small>}
        {p.slug==="bhutan"&&<small>Double sharing</small>}
        {p.priceOptions&&<small>Rates vary by group size</small>}
      </div>
      <div className="card-actions"><Link className="btn btn-outline" to="/packages/$slug" params={{slug:p.slug}}>View details <ArrowRight size={15}/></Link>
        <Link className="btn btn-gold" to="/enquiry" search={{destination:p.destination,type:p.type==="Holiday"?"Customized Holiday":p.type,package:p.slug}}>
          Enquire now <ArrowRight size={16}/></Link></div>
    </div></article>)}</div>
}
export function ServiceList() {
  return <div className="service-cards">{services.map(([name,description],i)=><article key={name} id={name.toLowerCase().replaceAll(" ","-")}><span className="service-icon">{[<Plane/>,<Compass/>,<Heart/>,<MapPin/>][i%4]}</span><h3>{name}</h3><p>{description}</p></article>)}</div>
}
export function HomePage() {
  return <>
    <section className="hero-section"><img className="hero-photo" src={heroImage} alt="Tropical island resort surrounded by blue water" fetchPriority="high"/>
      <div className="hero-shade"/><div className="hero-content wrap"><p className="eyebrow"><span/> CLOUD SEVEN VACATIONS</p>
        <h1>Explore the World<br/>with <em>Cloud Seven</em><br/>Vacations.</h1><p className="hero-tagline">{business.tagline}</p>
        <p>Considered journeys, thoughtfully planned around you.</p>
        <div className="hero-actions"><Link className="btn btn-gold" to="/destinations">Explore destinations <ArrowRight size={16}/></Link><EnquiryLink/></div>
      </div>
    </section>
    <div className="intro-strip"><div className="wrap"><small>TRAVEL WITH CLOUD SEVEN</small><p>Every great journey begins with <em>a feeling.</em></p></div></div>
    <section className="section wrap"><div className="section-title"><div><p className="eyebrow"><span/> THE WORLD, IN GOOD COMPANY</p><h2>Somewhere <em>is calling.</em></h2></div><Link className="text-link" to="/destinations">All destinations <ArrowRight size={16}/></Link></div>
      <DestinationCards items={destinations.filter(d=>["Maldives","Dubai","Bali"].includes(d.name))}/></section>
    <section className="section soft"><div className="wrap"><div className="section-title"><div><p className="eyebrow"><span/> HOLIDAY IDEAS</p><h2>Featured <em>packages.</em></h2></div><Link className="text-link" to="/packages">All packages <ArrowRight size={16}/></Link></div><PackageCards/></div></section>
    <section className="section wrap"><div className="section-title"><div><p className="eyebrow"><span/> WHAT WE PLAN</p><h2>Travel <em>services.</em></h2></div><Link className="text-link" to="/services">All services <ArrowRight size={16}/></Link></div><ServiceList/></section>
    <section className="section navy"><div className="wrap"><p className="eyebrow"><span/> THE CLOUD SEVEN DIFFERENCE</p><h2>Travel well. <em>Feel everything.</em></h2>
      <div className="reasons-grid">{[["Personalized planning","Your interests and pace guide the conversation."],["Travel assistance","A dedicated point of contact for planning details."],["Flexible ideas","Discuss options around your timing and budget."]].map(([a,b])=><div key={a}><Sparkles size={22}/><h3>{a}</h3><p>{b}</p></div>)}</div></div></section>
    <section className="section wrap about-preview"><div><p className="eyebrow"><span/> ABOUT US</p><h2>Thoughtful travel.<br/><em>Room to wonder.</em></h2><p>Cloud Seven Vacations helps you shape meaningful journeys with Executive Director Prem Raj Sagar.</p><Link className="text-link" to="/about">Meet Cloud Seven <ArrowRight size={16}/></Link></div><div className="cta-panel"><h3>Where to next?</h3><p>Tell us about the journey you have in mind.</p><EnquiryLink/></div></section>
  </>
}
export function DestinationIndex({region}: {region?:string}) {
  const title = region==="international"?"International destinations":region==="domestic"?"Indian destinations":"All destinations";
  return <><PageHeading eyebrow="Explore the world" title={title} description="Find inspiration for your next journey and discover the places, seasons and sights worth exploring."/>
    <section className="section wrap"><div className="filter-links"><Link to="/destinations">All</Link><Link to="/destinations/international">International</Link><Link to="/destinations/domestic">India</Link></div>
      <DestinationCards items={destinations.filter(d=>!region||d.region===region)}/></section></>
}
export function DestinationDetail({slug}: {slug:string}) {
  const d=destinations.find(x=>x.slug===slug);
  if(!d) throw notFound();
  return <><section className="detail-hero"><img src={d.image} alt={d.name}/><div className="wrap"><p className="eyebrow"><span/> DESTINATION GUIDE</p><h1>{d.name}</h1></div></section>
    <section className="section wrap detail-layout"><div><h2>Discover <em>{d.name}.</em></h2><p>{d.intro}</p><h3>Popular attractions</h3><p>{d.attractions}</p><h3>Best time to visit</h3><p>{d.season}. Seasons vary by location and year.</p>{d.slug==="vietnam"&&<div className="destination-gallery"><img src="/travel/vietnam-hanoi.webp" alt="Train Street in Hanoi, Vietnam" loading="lazy"/><small>Hanoi photo by <a href="https://commons.wikimedia.org/wiki/File:Train_street,_Hanoi_(50012106061).jpg">Rod Waddington</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a> · resized.</small></div>}</div><aside className="cta-panel"><h3>Plan a visit</h3><p>Share your dates and interests to discuss a tailored itinerary.</p><EnquiryLink destination={d.name}/></aside></section></>
}
export function PackageIndex({type}: {type?:string|undefined}) {
  return <><PageHeading eyebrow="Holiday collection" title={type?type+" packages":"Holiday packages"} description="Explore our holiday collection, compare package details and confirm your preferred dates with our team."/>
    <section className="section wrap"><div className="filter-links"><Link to="/packages">All packages</Link><Link to="/packages/honeymoon">Honeymoon</Link><Link to="/packages/family">Family holidays</Link></div><PackageCards type={type}/></section></>
}
export function ServicesPage() {
  return <><PageHeading eyebrow="Travel services" title="A plan for every journey" description="From a first idea to the details of your route, explore the ways we can help."/><section className="section wrap"><ServiceList/><div className="section-end"><EnquiryLink/></div></section></>
}
export function AboutPage() {
  return <><PageHeading eyebrow="About Cloud Seven" title="Thoughtful travel. Room to wonder." description="Explore the world with us."/><section className="section wrap detail-layout"><div><h2>Welcome to <em>Cloud Seven.</em></h2><p>We help travelers plan domestic and international holidays, from family trips to honeymoon escapes. Our approach begins with your interests, timing and preferred pace.</p><p>Based in Vasundhara, Ghaziabad, we welcome enquiries for personalized travel planning.</p><EnquiryLink/></div><aside className="cta-panel"><p className="eyebrow"><span/> YOUR TRAVEL CONTACT</p><h3>{business.director}</h3><p>Executive Director</p><Link className="text-link" to="/contact">Contact us <ArrowRight size={16}/></Link></aside></section></>
}
export function ContactPage() {
  return <><PageHeading eyebrow="Get in touch" title="Contact us" description="Speak with Cloud Seven Vacations about your next trip."/><section className="section wrap detail-layout"><div><h2>Say <em>hello.</em></h2><div className="contact-lines"><p><strong>Executive Director</strong><br/>{business.director}</p><p><strong>Phone</strong><br/><a href="tel:+918076596242">{business.phone}</a></p><p><strong>Email</strong><br/><a href={"mailto:"+business.email}>{business.email}</a></p><p><strong>Address</strong><br/>{business.address}</p></div><div className="contact-buttons"><a className="btn btn-whatsapp" href="https://wa.me/918076596242" target="_blank" rel="noreferrer"><WhatsAppIcon/> WhatsApp</a><a className="btn btn-outline" href="tel:+918076596242"><PhoneCall size={18}/> Call</a></div></div><aside className="cta-panel"><h3>Planning a trip?</h3><p>Send your travel preferences to start a conversation.</p><EnquiryLink/></aside></section></>
}

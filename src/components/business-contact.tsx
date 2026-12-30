import { MapPin, Mail, PhoneCall } from "lucide-react";
import { business } from "@/lib/travel-data";
import { WhatsAppIcon } from "./contact-icons";

export function BusinessContact() {
  return <section className="business-contact" aria-label="Cloud Seven Vacations business contact">
    <p className="eyebrow"><span/> YOUR TRAVEL CONTACT</p>
    <h3>{business.name}</h3><p>{business.tagline}</p>
    <p><strong>{business.director}</strong> · Executive Director</p>
    <div className="business-contact-lines">
      <a href="tel:+918076596242"><PhoneCall size={16}/> {business.phone}</a>
      <a href="https://wa.me/918076596242" target="_blank" rel="noreferrer"><WhatsAppIcon size={16}/> WhatsApp</a>
      <a href={"mailto:"+business.email}><Mail size={16}/> {business.email}</a>
      <p><MapPin size={16}/> {business.address}</p>
    </div>
  </section>;
}

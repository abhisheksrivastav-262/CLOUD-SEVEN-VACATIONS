import { WhatsAppIcon } from "./contact-icons";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, ChevronDown, Menu, PhoneCall, X } from "lucide-react";
import { Brand } from "./brand";
import { business } from "@/lib/travel-data";

const navigation = [
  {label:"Home", to:"/"},
  {label:"About", to:"/about"},
  {label:"Destinations", to:"/destinations", children:[["All destinations","/destinations"],["International","/destinations/international"],["India","/destinations/domestic"]]},
  {label:"Services", to:"/services"},
  {label:"Packages", to:"/packages", children:[["All packages","/packages"],["Honeymoon","/packages/honeymoon"],["Family holidays","/packages/family"]]},
  {label:"Contact", to:"/contact"},
] as const;

export function SiteLayout({children}: {children: React.ReactNode}) {
  const pathname = useRouterState({select:s=>s.location.pathname});
  const [open,setOpen] = useState(false);
  useEffect(()=>{
    setOpen(false);
    document.querySelectorAll(".nav-dropdown[open]").forEach(el=>el.removeAttribute("open"));
  },[pathname]);
  useEffect(()=>{
    const dismiss=(event:MouseEvent)=>{
      document.querySelectorAll(".nav-dropdown[open]").forEach(el=>{
        if(event.target instanceof Node && !el.contains(event.target)) el.removeAttribute("open");
      });
    };
    const escape=(event:KeyboardEvent)=>{
      if(event.key==="Escape") document.querySelectorAll(".nav-dropdown[open]").forEach(el=>el.removeAttribute("open"));
    };
    document.addEventListener("click",dismiss);
    document.addEventListener("keydown",escape);
    return ()=>{document.removeEventListener("click",dismiss);document.removeEventListener("keydown",escape)};
  },[]);
  useEffect(()=>{
    if(!open) return;
    const close=(e:KeyboardEvent)=>{if(e.key==="Escape") setOpen(false)};
    window.addEventListener("keydown",close);
    return ()=>window.removeEventListener("keydown",close);
  },[open]);
  return <div className="site-shell" id="top">
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(item=><div className="nav-item" key={item.to}>
            <Link to={item.to} className={pathname===item.to || (item.to!=="/" && pathname.startsWith(item.to+"/")) ? "nav-active":""}>{item.label}</Link>
            {"children" in item && <details className="nav-dropdown"><summary aria-label={item.label+" menu"}><ChevronDown size={15}/></summary>
              <div>{item.children.map(([label,to])=><Link key={to} to={to} onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}>{label}</Link>)}</div>
            </details>}
          </div>)}
        </nav>
        <Link to="/enquiry" search={{destination:"",type:""}} className="btn btn-gold header-book">Book your trip <ArrowUpRight size={16}/></Link>
        <button className="menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      {open && <div className="drawer-backdrop" onClick={()=>setOpen(false)}><nav className="mobile-drawer" aria-label="Mobile navigation" onClick={e=>e.stopPropagation()}>
        <div className="drawer-heading">Explore <button aria-label="Close navigation" onClick={()=>setOpen(false)}><X/></button></div>
        {navigation.map(item=><div key={item.to}><Link to={item.to} onClick={()=>setOpen(false)}>{item.label}</Link>
          {"children" in item && item.children.slice(1).map(([label,to])=><Link className="drawer-sub" key={to} to={to} onClick={()=>setOpen(false)}>{label}</Link>)}
        </div>)}
        <Link to="/enquiry" search={{destination:"",type:""}} className="btn btn-gold" onClick={()=>setOpen(false)}>Book your trip</Link>
      </nav></div>}
    </header>
    <main>{children}</main>
    <footer className="site-footer">
      <div className="footer-grid wrap">
        <div><Brand footer/><p>{business.tagline}</p></div>
        <div><h3>Quick links</h3><Link to="/about">About us</Link><Link to="/packages">Holiday packages</Link><Link to="/contact">Contact</Link><Link to="/enquiry" search={{destination:"",type:""}}>Travel enquiry</Link></div>
        <div><h3>Destinations</h3><Link to="/destinations/international">International</Link><Link to="/destinations/domestic">India</Link><Link to="/packages/honeymoon">Honeymoon</Link></div>
        <div><h3>Travel services</h3><Link to="/services">All services</Link><Link to="/packages/family">Family holidays</Link><Link to="/services" hash="group-tours">Group tours</Link></div>
        <div><h3>Get in touch</h3><a href="tel:+918076596242">{business.phone}</a><a href={"mailto:"+business.email}>{business.email}</a><p>{business.address}</p></div>
      </div>
      <div className="footer-bottom wrap">© {new Date().getFullYear()} {business.name}
        <details className="photo-credits"><summary>Photo credits</summary>
          <p>Travel photography via Unsplash. Location photos by <a href="https://unsplash.com/photos/VV0fF4EoZaI">Divya Agrawal</a>, <a href="https://unsplash.com/photos/YJ5af4Nz1Ng">Sarvesh Phansalkar</a>, <a href="https://unsplash.com/photos/iwTOYsXvxZ4">Dibbendu Koley</a> and <a href="https://unsplash.com/photos/sl_-oZHWXCo">Debarghya Meikap</a>.</p>
        </details>
      </div>
    </footer>
    <div className="floating-actions"><a href="https://wa.me/918076596242" target="_blank" rel="noreferrer" aria-label="WhatsApp Cloud Seven Vacations"><WhatsAppIcon/><span>WhatsApp</span></a><a href="tel:+918076596242" aria-label="Call +91 80765 96242"><PhoneCall size={19}/><span>Call</span></a><a href="#top" aria-label="Back to top"><ArrowUp size={19}/></a></div>
  </div>
}

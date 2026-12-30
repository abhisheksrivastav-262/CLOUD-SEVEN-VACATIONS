import { describe, expect, it } from "vitest";
import { holidayPackages, packageWhatsAppUrl } from "@/lib/holiday-packages";
describe("Holiday package enquiries",()=>{
  it.each(holidayPackages)("formats $slug enquiry",p=>{
    const n=p.groupSize||p.priceOptions?.[0]?.min||2;
    const url=new URL(packageWhatsAppUrl(p,n));
    expect(url.origin+url.pathname).toBe("https://wa.me/918076596242");
    const message=url.searchParams.get("text");
    expect(message).toContain(p.title);
    expect(message).toContain(p.duration);
    expect(message).toContain("Number of Travellers: "+n);
    expect(message).toContain(p.priceOptions?.find(x=>n>=x.min)?.price||p.price);
  });
  it.each([[2,"₹13,599"],[4,"₹10,600"],[6,"₹9,999"],[8,"₹9,999"]])("uses the Kashmir tier for %i travellers",(n,price)=>{
    const p=holidayPackages.find(x=>x.slug==="kashmir")!;
    expect(new URL(packageWhatsAppUrl(p,Number(n))).searchParams.get("text")).toContain(String(price));
  });
});

it("includes the requested shorter duration in the Manali WhatsApp message",()=>{
  const p=holidayPackages.find(x=>x.slug==="manali")!;
  const message=new URL(packageWhatsAppUrl(p,6,"Name: Test Traveller","4 nights / 5 days")).searchParams.get("text");
  expect(message).toContain("Please make it 4 nights / 5 days.");
  expect(message).toContain("Duration: 5 Nights / 6 Days");
});

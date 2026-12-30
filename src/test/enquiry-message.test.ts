import { describe, expect, it } from "vitest";
import { enquiryWhatsAppUrl } from "@/lib/enquiry-message";
describe("WhatsApp handoff",()=>{
  it("includes the enquiry details in the owner’s WhatsApp link",()=>{
    const url=new URL(enquiryWhatsAppUrl({name:"Test Traveller",phone:"9876543210",email:"test@example.com",
      travellers:3,travelType:"Family Vacation",destination:"Kerala",travelDate:"2027-01-15",message:"A quiet trip & backwaters"}));
    expect(url.origin+url.pathname).toBe("https://wa.me/918076596242");
    const message=url.searchParams.get("text");
    for(const value of ["Test Traveller","test@example.com","3","Family Vacation","Kerala","2027-01-15","A quiet trip & backwaters"])
      expect(message).toContain(value);
  });
});

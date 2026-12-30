import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { enquiryWhatsAppUrl } from "./enquiry-message";

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  travellers: z.number().int().min(1).max(100),
  travelType: z.string().min(2).max(80),
  phone: z.string().trim().min(6).max(30),
  destination: z.string().trim().min(2).max(120),
  travelDate: z.union([z.iso.date(), z.literal("")]),
  message: z.string().trim().max(1500),
  trap: z.string().max(200),
});

export const submitTravelEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    if (data.trap || !process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"])
      return { ok: false, whatsappUrl: "" };
    const fullMessage = [`Email: ${data.email}`, `Travellers: ${data.travellers}`, `Travel type: ${data.travelType}`, `Message: ${data.message}`].join("\n");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: enquiry, error } = await supabaseAdmin
      .from("travel_enquiries")
      .insert({
        name: data.name,
        phone: data.phone,
        destination: data.destination,
        travel_date: data.travelDate || null,
        message: fullMessage,
      })
      .select("id")
      .single();

    if (error || !enquiry) {
      console.error("Travel enquiry could not be saved.", error?.message);
      return { ok: false, whatsappUrl: "" };
    }

    if (!data.trap) {
      try {
        const { notifyOwner } = await import("@lovable.dev/email-js");
        await notifyOwner(
          {
            subject: "New travel enquiry | CLOUD SEVEN VACATIONS",
            text: [
              `Name: ${data.name}`,
              `Phone: ${data.phone}`,
              `Email: ${data.email}`,
              `Travellers: ${data.travellers}`,
              `Travel type: ${data.travelType}`,
              `Destination: ${data.destination}`,
              `Travel date: ${data.travelDate || "Not specified"}`,
              `Message: ${data.message || "Not provided"}`,
            ].join("\n"),
          },
          {
            apiKey: process.env["LOVABLE_API_KEY"],
            idempotencyKey: `travel-enquiry-${enquiry.id}`,
          },
        );
      } catch {
        // The enquiry is already safely stored; do not block its WhatsApp handoff.
      }
    }


    return {
      ok: true,
      whatsappUrl: enquiryWhatsAppUrl(data),
    };
  });
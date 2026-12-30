type EnquiryMessage = {
  name:string;
  phone:string;
  email:string;
  travellers:number;
  travelType:string;
  destination:string;
  travelDate:string;
  message:string;
};
export function enquiryWhatsAppUrl(data:EnquiryMessage) {
  const text=[
    "Hello Cloud Seven Vacations, I would like to enquire about a trip.",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Travellers: ${data.travellers}`,
    `Travel type: ${data.travelType}`,
    `Destination: ${data.destination}`,
    `Travel date: ${data.travelDate || "Not specified"}`,
    `Message: ${data.message || "Not provided"}`,
  ].join("\n");
  return `https://wa.me/918076596242?text=${encodeURIComponent(text)}`;
}

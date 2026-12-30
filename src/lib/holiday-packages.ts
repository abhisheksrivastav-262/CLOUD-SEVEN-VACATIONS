export type ItineraryDay = { title: string; details: string[] };
export type TravelPackage = {
  slug: string; destination: string; type: string; duration: string; title: string;
  highlights: string; image: string; price?: string; ex?: string; groupSize?: number; defaultTravellers?: number;
  priceOptions?: { price: string; min: number }[]; overview?: string; inclusions?: string[]; exclusions?: string[];
  accommodation?: string[]; itinerary?: ItineraryDay[]; notes?: string[]; gallery?: string[];
};
const photo = (name: string) => `/travel/${name}.webp`;
export const holidayPackages: TravelPackage[] = [
  {
    slug:"bhutan", destination:"Bhutan", type:"Holiday", title:"Bhutan Holiday Package",
    duration:"6 Nights / 7 Days", price:"₹25,999 per person", ex:"NJP / Bagdogra",
    image:photo("bhutan-tiger-nest"), gallery:[photo("bhutan-paro"),photo("bhutan-punakha")],
    highlights:"Phuentsholing · Thimphu · Punakha · Paro",
    overview:"Explore Bhutan’s mountain roads, historic dzongs and Buddhist landmarks on a seven-day journey through Phuentsholing, Thimphu and Paro.",
    accommodation:["2 nights Phuentsholing","2 nights Thimphu","2 nights Paro"],
    inclusions:[
      "Sustainable Development Fee (SDF): ₹1,200 per night",
      "Certified English-speaking Bhutanese tour guide",
      "3-star / 3-star deluxe accommodation with breakfast and dinner",
      "Pickup and drop in an AC vehicle, with non-AC travel inside Bhutan",
      "Guide allowance",
      "Driver allowances, toll tax, parking charges and state taxes",
      "Immigration permit processing",
    ],
    exclusions:["Airfare / train fare","Entry fees to monuments, zoos and museums","Lunch"],
    notes:["Price is based on double sharing.","Distances and driving times are approximate. Permit processing and visits are subject to local conditions."],
    itinerary:[
      {title:"Bagdogra to Phuentsholing",details:["Pickup from Bagdogra and drive to Phuentsholing.","Approx. 160 km / 4 hours driving.","Meet and greet on arrival. Overnight at Phuentsholing."]},
      {title:"Phuentsholing to Thimphu",details:["Morning permit processing.","Visit Kharbandi Gompa / Milerapa Lhakhang and enjoy mountain views and countryside.","Drive to Thimphu, Bhutan’s capital. Approx. 180 km / 6 hours.","Overnight at Thimphu."]},
      {title:"Dochula Pass and Punakha sightseeing",details:["Full-day sightseeing at Dochula Pass (3,080 metres) with Himalayan views.","Visit Punakha Dzong and the junction of the Pho Chu and Mo Chu rivers.","Visit the suspension bridge and Chimmi Monastery view.","Return to Thimphu for the overnight stay."]},
      {title:"Thimphu sightseeing to Paro",details:["SAARC Building (outside view), National Library and Handicraft Emporium.","Local cultural museum, National Memorial Chorten, Buddha Point and Hindu Temple.","Takin Reserve Centre, Tashichodzong (Seat of Government), Folk Heritage Museum, Zorig Chusum School, Buddhist Art Gallery and Clock Tower Square.","Drive to Paro, approx. 65 km / 2 hours. Overnight at Paro."]},
      {title:"Paro local sightseeing",details:["Visit Nya Mey Zam Bridge, Rinpung Dzong and Kichu Lhakhang.","Paro International Airport viewpoint, Tiger Nest viewpoint and museum.","Overnight at Paro."]},
      {title:"Paro to Phuentsholing",details:["Morning EX from Paro. Approx. 180 km / 6 hours.","Overnight at Phuentsholing."]},
      {title:"Phuentsholing to Bagdogra",details:["Drive to Bagdogra, approx. 160 km / 4 hours.","Drop at Bagdogra. Tour concludes."]},
    ],
  },
  {
    slug:"manali",destination:"Manali",type:"Holiday",title:"Manali Holiday Package",
    duration:"4 Nights / 5 Days",price:"₹8,250 per person",image:photo("manali-snow"),defaultTravellers:4,
    gallery:["manali","manali-snow"].map(photo),highlights:"Mountain valleys · Premium resort · Personal car sightseeing",
    overview:"A mountain escape in Manali with a premium resort stay, meals and sightseeing by personal car. The supplied plan includes three resort nights and two nights of coach travel.",
    inclusions:["3 nights in a premium resort","Daily buffet breakfast and dinner","Sightseeing by personal car","Welcome drinks on arrival","2 nights of coach travel","Pickup and drop"],
    notes:["EX location and day-wise schedule are to be confirmed with the company."],
  },
  {
    slug:"kashmir",destination:"Kashmir",type:"Holiday",title:"Kashmir Holiday Package",
    duration:"5 Nights / 6 Days",price:"From ₹9,999 per person",image:photo("kashmir-houseboats"),
    gallery:["kashmir-lake","kashmir-gulmarg","kashmir-valley"].map(photo),
    highlights:"Srinagar houseboat · Gulmarg · Sonmarg · Pahalgam",
    overview:"Discover Srinagar’s houseboat scenery and the mountain landscapes of Gulmarg, Sonmarg and Pahalgam. Ask about the early booking offer when planning your trip.",
    priceOptions:[{price:"₹9,999 per person",min:6},{price:"₹10,600 per person",min:4},{price:"₹13,599 per person",min:2}],
    inclusions:["5 nights in a 3-star hotel","Breakfast and dinner","All tours and transfers by private vehicle","1-hour complimentary Shikara ride","24/7 customer support over the phone"],
    notes:["Rates depend on the minimum group size shown. EX and day-wise schedule are to be confirmed."],
  },
  {
    slug:"darjeeling-gangtok",destination:"Darjeeling & Gangtok",type:"Holiday",title:"Darjeeling & Gangtok Holiday Package",
    duration:"6 Nights",price:"₹18,000 per person",ex:"NJP / Bagdogra",groupSize:4,
    image:photo("darjeeling"),gallery:[photo("gangtok")],
    highlights:"Darjeeling tea gardens · Himalayan views · Tiger Hill · Gangtok · Monasteries · Scenic valleys · Local sightseeing",
    overview:"Explore the hill landscapes of Darjeeling and Gangtok, with tea gardens, Himalayan views, monasteries and scenic valleys among the highlights.",
    notes:["₹18,000 per person is for a group of 4.","Request the full itinerary and confirmed inclusions from the company."],
  },
];
export function packageWhatsAppUrl(p: TravelPackage, travellers: number, contactDetails?:string, requestedDuration?:string) {
  const tier=p.priceOptions?.find(x=>travellers>=x.min);
  const price=tier?.price || p.price || "Request a quote";
  const message=["Hello Cloud Seven Vacations,","",`I am interested in booking the ${p.title}.`,"",
    `Package Price: ${price}`,`Duration: ${p.duration}`,`Number of Travellers: ${travellers}`,"",
    ...(requestedDuration?[`Please make it ${requestedDuration.replace(/[.!?]+$/, "")}.`,""]:[]),
    "Please share the complete itinerary, availability and booking details.", ...(contactDetails?["","Traveller details:",contactDetails]:[]),"","Thank you."].join("\n");
  return `https://wa.me/918076596242?text=${encodeURIComponent(message)}`;
}

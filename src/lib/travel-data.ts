import { holidayPackages, type TravelPackage } from "./holiday-packages";
export const business = {
  name: "CLOUD SEVEN VACATIONS",
  tagline: "Explore the world with us",
  director: "Prem Raj Sagar",
  phone: "+91-80765 96242",
  email: "premsagar1056@gmail.com",
  address: "A-009, Kalyani Apartment, Sector-6, Vasundhara, Ghaziabad, U.P.-201012",
};
const image = (id: string) => `/travel/${id}.webp`;
export const destinations = ([
  ["Dubai","international","photo-1512453979798-5ea266f8880c","A skyline of architectural landmarks meets desert landscapes.","Burj Khalifa, Dubai Creek, desert dunes","November–March"],
  ["Maldives","international","photo-1514282401047-d79a71a590e8","Turquoise lagoons and quiet islands set the scene for a slow escape.","Coral reefs, island lagoons, Malé","November–April"],
  ["Switzerland","international","photo-1464822759023-fed622ff2c3b","Alpine peaks, lakes and scenic rail journeys define this mountain getaway.","Zermatt, Lake Lucerne, Jungfrau region","June–September for hiking; December–March for snow"],
  ["Bali","international","photo-1537996194471-e657df975ab4","Temple landscapes, rice terraces and coastal retreats offer a varied island journey.","Ubud, Uluwatu, Tegallalang","April–October"],
  ["Sri Lanka","international","sri-lanka","Explore ancient rock fortresses, lush tea country and tropical coastlines.","Sigiriya, Kandy, Ella, Galle","December–April for the south and west coast"],
  ["Vietnam","international","vietnam","Explore limestone islands in Ha Long Bay, historic streets and lantern-lit towns.","Ha Long Bay, Hanoi, Hoi An, Ho Chi Minh City","Varies by region; March–April is a popular time to explore"],
  ["Thailand","international","photo-1528181304800-259b08848526","From Bangkok temples to island beaches, Thailand offers many ways to explore.","Bangkok, Chiang Mai, Phuket","November–February for much of the country"],
  ["Singapore","international","photo-1525625293386-3f8f99389edd","A compact city with gardens, waterfront architecture and diverse food neighbourhoods.","Gardens by the Bay, Marina Bay, Chinatown","February–April"],
  ["Malaysia","international","photo-1596422846543-75c6fc197f07","City skylines and tropical islands make Malaysia a versatile holiday choice.","Kuala Lumpur, Langkawi, George Town","December–April for the west coast"],
  ["Kashmir","domestic","kashmir","Mountain valleys, lakes and gardens make Kashmir a scenic getaway.","Dal Lake, Gulmarg, Pahalgam","April–October; winter for snow"],
  ["Manali","domestic","manali","A Himalayan mountain town with riverside walks and alpine scenery.","Solang Valley, Hadimba Temple, Old Manali","March–June; December–February for snow"],
  ["Goa","domestic","photo-1512343879784-a960bf40e7f2","Coastal villages, beaches and historic churches offer a relaxed holiday pace.","Baga Beach, Old Goa, Panaji","November–February"],
  ["Kerala","domestic","photo-1602216056096-3b40cc0c9944","Backwaters, hill plantations and coastal towns bring variety to a southern escape.","Alleppey, Munnar, Fort Kochi","October–March"],
  ["Rajasthan","domestic","photo-1477587458883-47145ed94245","Explore forts, palaces and desert landscapes across Rajasthan.","Jaipur, Udaipur, Jaisalmer","October–March"],
  ["Shimla","domestic","shimla","A hill station known for colonial architecture and forested mountain views.","The Ridge, Mall Road, Jakhu Temple","March–June; winter for snow"],
  ["Uttarakhand","domestic","photo-1544735716-392fe2489ffa","Himalayan trails, riverside towns and mountain retreats invite exploration.","Rishikesh, Nainital, Auli","March–June; September–November"],
  ["Andaman","domestic","andaman","Island beaches and marine scenery make for a laid-back coastal journey.","Swaraj Dweep, Shaheed Dweep, Cellular Jail","November–April"],
] as const).map(([name, region, photo, intro, attractions, season]) => ({
  name, region, slug: name.toLowerCase().replaceAll(" ", "-"), image: image(photo), intro, attractions, season,
}));
export const services = ([
  ["International Tours","Explore overseas routes and discuss the destination, pace and travel arrangements that suit you."],
  ["Domestic Tours","Discover Indian hill stations, beaches, heritage cities and regional escapes."],
  ["Honeymoon Packages","Plan a romantic getaway around your preferred setting and pace."],
  ["Family Vacations","Shape a journey with different ages, interests and rest time in mind."],
  ["Group Tours","Coordinate a shared itinerary around your group’s interests and dates."],
  ["Customized Holiday Packages","Build a holiday around your own destinations, timing and budget."],
  ["Hotel Booking Assistance","Discuss accommodation preferences and help compare suitable options."],
  ["Travel Planning","Get help organizing your route, timing and travel preferences."],
] as const);
const existingPackages = [
  {slug:"maldives-honeymoon", destination:"Maldives", type:"Honeymoon", duration:"5 days / 4 nights", title:"Maldives Island Escape", highlights:"Lagoon views · Island leisure · Sunset moments"},
  {slug:"bali-honeymoon", destination:"Bali", type:"Honeymoon", duration:"6 days / 5 nights", title:"Bali for Two", highlights:"Ubud · Coastal scenery · Temple landscapes"},
  {slug:"dubai-family", destination:"Dubai", type:"Family", duration:"5 days / 4 nights", title:"Dubai City & Desert", highlights:"City landmarks · Desert scenery · Waterfront walks"},
  {slug:"kerala-family", destination:"Kerala", type:"Family", duration:"6 days / 5 nights", title:"Kerala Backwaters & Hills", highlights:"Alleppey · Munnar · Kochi"},
].map(p => ({...p, image: destinations.find(d => d.name === p.destination)!.image}));
export const packages: TravelPackage[] = [...holidayPackages, ...existingPackages];
export const travelTypes = ["International Tour","Domestic Tour","Honeymoon","Family Vacation","Group Tour","Customized Holiday"];

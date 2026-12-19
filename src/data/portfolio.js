import urls from "../urls.json";
export { urls };
const assets = import.meta.glob("../assets/work*.webp", {
  eager: true,
  import: "default",
});
export const images = Object.fromEntries(
  Object.entries(assets).map(([file, image]) => [
    file.replace("../assets/", "./assets/"),
    image,
  ]),
);
export const projects = [
  ["Hello Packers", "Home, office and vehicle relocation in Mumbai"],
  ["Smart Library", "Library management • Books, members and loans"],
  ["Elegance Heights", "Real estate • Residences, floor plans and amenities"],
  ["APM Relocation", "Moving services and quote requests"],
  ["InfluGrow", "Influencer marketing • Creator campaigns"],
  ["InsuraTrack", "Insurance management • Policies and renewals"],
  ["AI Sales OS", "Sales CRM • Moving enquiries and follow-ups"],
  ["Herga’s Solutions", "Residential and industrial rooftop solar"],
  ["Jimkey Ecopower", "Environmental compliance and resource recovery"],
  ["Elite Cargo", "Packing, transport and moving enquiries"],
];

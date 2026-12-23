export const services = [
  {
    title: "Rent a property",
    description:
      "Find a flat, builder floor, shop or office in West Delhi. Share your budget and preferred location to arrange viewings.",
    request: "rent a residential or commercial property",
  },
  {
    title: "Let your property",
    description:
      "Find tenants for your home, shop or office. We coordinate viewings and help with the rental agreement.",
    request: "let out my residential or commercial property",
  },
  {
    title: "Buy a property",
    description:
      "Compare homes and commercial spaces by location, size and price before you make an offer.",
    request: "buy a residential or commercial property",
  },
  {
    title: "Sell a property",
    description:
      "Reach buyers looking for a home, shop or office in West Delhi. We arrange visits and help you review offers.",
    request: "sell my residential or commercial property",
  },
  {
    title: "Renovation and interiors",
    description:
      "Plan a renovation or update the interiors of your home, shop or office.",
    request: "discuss renovation and interiors",
  },
  {
    title: "Builder collaboration",
    description:
      "Partner with a builder to redevelop your property into four floors of flats. The builder can receive one floor in return for construction, subject to approvals and agreed terms.",
    request:
      "discuss a builder collaboration for four floors of flats in exchange for one floor",
  },
] as const;

export function enquiryLink(service: (typeof services)[number]) {
  return (
    "https://wa.me/919654137185?text=" +
    encodeURIComponent(`Hello Unique Estates, I'd like to ${service.request}.`)
  );
}

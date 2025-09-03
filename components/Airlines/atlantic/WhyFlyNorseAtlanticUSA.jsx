import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyNorseAtlanticUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#003366] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                AFFORDABLE TRANSATLANTIC TRAVEL — MODERN FLEET
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly Smart with{" "}
              <span className="text-[#00AEEF] block md:inline">
                Norse Atlantic Airways
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Norse Atlantic connects major U.S. cities to Europe with low
              fares, modern Dreamliner aircraft, and reliable service.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#00AEEF] text-[#003366] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg border-2 border-white transition-colors">
                View All Routes
              </button>
            </div>

            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#00AEEF] rounded-full mr-2" />
                U.S. Hubs: JFK, MIA, LAX, BOS
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#00AEEF] rounded-full mr-2" />
                Destinations: London, Oslo, Paris, Rome
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#00AEEF] rounded-full mr-2" />
                Boeing 787 Dreamliner Fleet
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#00AEEF]" />
                Top Norse Atlantic Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → London Gatwick (LGW)",
                    price: "$299",
                    details: "Nonstop • 7h 10m • Dreamliner",
                  },
                  {
                    route: "Miami (MIA) → Oslo (OSL)",
                    price: "$349",
                    details: "Nonstop • Scenic Nordic route",
                  },
                  {
                    route: "Los Angeles (LAX) → Paris (CDG)",
                    price: "$399",
                    details: "Nonstop • Great for budget luxury",
                  },
                  {
                    route: "Boston (BOS) → Rome (FCO)",
                    price: "$379",
                    details: "Nonstop • Seasonal availability",
                  },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">{deal.details}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#00AEEF]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-white">
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Informational Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-8 text-center">
            Norse Atlantic Airways — Affordable Long-Haul Travel
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Norse Atlantic Airways is a low-cost, long-haul airline based in
              Norway, offering transatlantic flights from major U.S. cities to
              Europe. Operating a fleet of modern Boeing 787 Dreamliners, Norse
              combines comfort, style, and affordability.
            </p>

            <h3 className="text-xl font-bold text-[#003366] mt-8">
              Why Fly Norse Atlantic?
            </h3>
            <ul className="list-disc pl-6">
              <li>Budget-friendly transatlantic fares</li>
              <li>Spacious cabins on modern Boeing 787 aircraft</li>
              <li>Premium Cabin options with extra legroom and recline</li>
              <li>Reliable on-time performance and safety</li>
              <li>Eco-efficient operations with lower carbon footprint</li>
              <li>Flexible baggage and fare options</li>
            </ul>

            <h3 className="text-xl font-bold text-[#003366] mt-8">
              Fleet & Service
            </h3>
            <p>Norse Atlantic operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boeing 787-9 Dreamliner</strong>: Widebody, long-haul
                comfort
              </li>
              <li>Modern interiors, high cabin pressure & low noise</li>
              <li>
                Optional Premium Cabin with more space & priority boarding
              </li>
            </ul>

            <h3 className="text-xl font-bold text-[#003366] mt-8">
              U.S. Cities & Connections
            </h3>
            <ul className="list-disc pl-6">
              <li>New York (JFK) to London, Oslo, Rome</li>
              <li>Miami (MIA) to Oslo</li>
              <li>Los Angeles (LAX) to Paris</li>
              <li>Boston (BOS) to Rome</li>
            </ul>

            <h3 className="text-xl font-bold text-[#003366] mt-8">
              Explore Europe on a Budget
            </h3>
            <p>
              Whether you’re planning a city break in London or a romantic
              getaway in Paris, Norse Atlantic lets you fly affordably without
              sacrificing comfort.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#003366] hover:bg-[#001d3d] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Norse Atlantic Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

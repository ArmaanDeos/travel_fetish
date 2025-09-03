import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyFrenchBeeUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#002A5C] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                LOW-COST LONG-HAUL — FRENCH TOUCH EXPERIENCE
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly Stylishly Affordable with{" "}
              <span className="text-[#99C6F2] block md:inline">French Bee</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              French Bee offers budget-friendly nonstop flights from the U.S. to
              Paris, Tahiti, and beyond — with modern A350 aircraft, flexible
              fares, and a French flair.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#99C6F2] text-[#002A5C] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#99C6F2] rounded-full mr-2" />
                U.S. Cities: Newark, Los Angeles, San Francisco, Miami
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#99C6F2] rounded-full mr-2" />
                Hub: Paris Orly Airport (ORY)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#99C6F2] rounded-full mr-2" />
                Fleet: Airbus A350-900 & A350-1000
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#99C6F2]" />
                Top French Bee Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Newark (EWR) → Paris Orly (ORY)",
                    price: "$290",
                    details: "Nonstop to Paris • Budget-friendly fares",
                  },
                  {
                    route: "San Francisco (SFO) → Tahiti (PPT)",
                    price: "$399",
                    details: "Dreamy islands • Modern A350 flight",
                  },
                  {
                    route: "Miami (MIA) → Paris Orly (ORY)",
                    price: "$350",
                    details: "French flair • Low-cost long-haul travel",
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
                      <p className="text-2xl font-bold text-[#99C6F2]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#002A5C] mb-8 text-center">
            French Bee — Affordable International Flights with a French Touch
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              French Bee is a French low-cost airline offering direct flights
              from the U.S. to Paris, French Polynesia, and the Caribbean.
              Combining modern aircraft and affordable fares, it’s a smart way
              to explore Europe and the islands.
            </p>

            <h3 className="text-xl font-bold text-[#002A5C] mt-8">
              Why Choose French Bee?
            </h3>
            <ul className="list-disc pl-6">
              <li>Low-cost, long-haul flights to France and beyond</li>
              <li>Modern Airbus A350 fleet with quiet cabins</li>
              <li>Multiple fare tiers to match every traveler's needs</li>
              <li>In-flight entertainment, meals, and baggage add-ons</li>
              <li>Eco-efficient flying with lower CO₂ emissions</li>
            </ul>

            <h3 className="text-xl font-bold text-[#002A5C] mt-8">
              Fleet & Amenities
            </h3>
            <p>French Bee operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Airbus A350-900 & A350-1000</strong> — quiet,
                fuel-efficient widebodies
              </li>
              <li>Premium & economy seating, USB & Wi-Fi options</li>
              <li>Pre-order meals, inflight shopping, and comfort kits</li>
            </ul>

            <h3 className="text-xl font-bold text-[#002A5C] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>Newark (EWR) → Paris Orly (ORY)</li>
              <li>Miami (MIA) → Paris Orly (ORY)</li>
              <li>San Francisco (SFO) → Tahiti (PPT)</li>
              <li>Los Angeles (LAX) → Paris Orly (ORY)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#002A5C] mt-8">
              Great for Budget Travelers & Island Explorers
            </h3>
            <p>
              Whether you're heading to the Eiffel Tower or lounging on a beach
              in Bora Bora, French Bee helps you get there for less — without
              compromising comfort.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#002A5C] hover:bg-[#001C3D] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call French Bee Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

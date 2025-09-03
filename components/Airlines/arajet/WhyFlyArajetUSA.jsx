import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyArajetUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#E63946] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                LATIN AMERICA'S LOWEST FARES — NONSTOP SUN & CULTURE
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Nonstop to the Caribbean with{" "}
              <span className="text-[#FFE3E6] block md:inline">Arajet</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Arajet is the Dominican Republic’s low-cost airline offering
              nonstop service from the U.S. to Santo Domingo and easy
              connections to Latin America — modern fleet, budget fares, and
              tropical vibes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#FFE3E6] text-[#E63946] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#FFE3E6] rounded-full mr-2" />
                U.S. Cities: Miami (MIA), New York (JFK), San Juan (SJU)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFE3E6] rounded-full mr-2" />
                Hub: Santo Domingo (SDQ)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFE3E6] rounded-full mr-2" />
                Fleet: Boeing 737 MAX 8
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFE3E6]" />
                Top Arajet Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Santo Domingo (SDQ)",
                    price: "$180",
                    details:
                      "Nonstop Caribbean comfort • Great fares year-round",
                  },
                  {
                    route: "Miami (MIA) → Santo Domingo (SDQ)",
                    price: "$160",
                    details: "Quick escape • Easy access to Latin America",
                  },
                  {
                    route: "San Juan (SJU) → Santo Domingo (SDQ)",
                    price: "$90",
                    details: "Island hop in under an hour • Low-cost flights",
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
                      <p className="text-2xl font-bold text-[#FFE3E6]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#E63946] mb-8 text-center">
            Arajet Airlines — Low-Cost Gateway to the Caribbean & Latin America
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Arajet is a fast-growing low-cost carrier based in the Dominican
              Republic. With a modern Boeing 737 MAX fleet, it connects major
              U.S. cities with Santo Domingo and onward to Colombia, Peru, Costa
              Rica, and other Latin American destinations.
            </p>

            <h3 className="text-xl font-bold text-[#E63946] mt-8">
              Why Fly Arajet?
            </h3>
            <ul className="list-disc pl-6">
              <li>Nonstop U.S.–Caribbean flights at unbeatable fares</li>
              <li>Convenient connections to Latin America</li>
              <li>Modern Boeing 737 MAX fleet with low emissions</li>
              <li>Great for leisure, family, and cultural travel</li>
              <li>Friendly Dominican service and smooth operations</li>
            </ul>

            <h3 className="text-xl font-bold text-[#E63946] mt-8">
              Fleet & Amenities
            </h3>
            <p>Arajet operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boeing 737 MAX 8</strong> — fuel-efficient and reliable
              </li>
              <li>Comfortable seating, food & beverages for purchase</li>
              <li>Affordable baggage add-ons and seamless check-in</li>
            </ul>

            <h3 className="text-xl font-bold text-[#E63946] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>New York (JFK) → Santo Domingo (SDQ)</li>
              <li>Miami (MIA) → Santo Domingo (SDQ)</li>
              <li>San Juan (SJU) → Santo Domingo (SDQ)</li>
              <li>Connect to Medellín, Lima, Cartagena, and more</li>
            </ul>

            <h3 className="text-xl font-bold text-[#E63946] mt-8">
              Budget Travel, Caribbean Style
            </h3>
            <p>
              Whether you're visiting family, heading to the beach, or launching
              a Latin American adventure — Arajet brings you there affordably
              and comfortably.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#E63946] hover:bg-[#B72B36] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Arajet Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

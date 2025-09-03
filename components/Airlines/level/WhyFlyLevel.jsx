import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyLevelUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#005AA7] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                LOW-COST LONG-HAUL — MODERN EUROPEAN COMFORT
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly Smart, Travel Far with{" "}
              <span className="text-[#A4D1F5] block md:inline">LEVEL</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              LEVEL offers affordable long-haul flights between the U.S. and
              Europe with wide-body comfort, flexible fares, and digital service
              — perfect for savvy modern travelers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#A4D1F5] text-[#005AA7] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#A4D1F5] rounded-full mr-2" />
                U.S. Hub: New York JFK
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#A4D1F5] rounded-full mr-2" />
                Destinations: Barcelona, Paris, Madrid
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#A4D1F5] rounded-full mr-2" />
                Fleet: Airbus A330-200
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#A4D1F5]" />
                Top LEVEL Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Barcelona (BCN)",
                    price: "$350",
                    details: "Low-cost fares • On-demand entertainment",
                  },
                  {
                    route: "New York (JFK) → Paris Orly (ORY)",
                    price: "$400",
                    details: "Wide-body A330 • Digital cabin experience",
                  },
                  {
                    route: "Boston (BOS) → Madrid (MAD)",
                    price: "$390",
                    details: "Modern fleet • Great value travel",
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
                      <p className="text-2xl font-bold text-[#A4D1F5]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#005AA7] mb-8 text-center">
            LEVEL — Affordable Transatlantic Flights with Style
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              LEVEL is a dynamic European low-cost airline connecting the U.S.
              to Europe with nonstop flights at unmatched prices. Based in
              Barcelona, LEVEL focuses on comfort, innovation, and smart
              service.
            </p>

            <h3 className="text-xl font-bold text-[#005AA7] mt-8">
              Why Choose LEVEL?
            </h3>
            <ul className="list-disc pl-6">
              <li>Low fares on long-haul routes without compromise</li>
              <li>Wide-body Airbus A330 aircraft for a smooth ride</li>
              <li>Personal screens with blockbuster movies & shows</li>
              <li>Fresh meals, seat upgrades & Wi-Fi on demand</li>
              <li>Eco-conscious operations and digital-first experience</li>
            </ul>

            <h3 className="text-xl font-bold text-[#005AA7] mt-8">
              Fleet & Amenities
            </h3>
            <p>LEVEL operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Airbus A330-200</strong>: Over 300 seats with premium
                economy options
              </li>
              <li>Onboard entertainment and Wi-Fi available</li>
              <li>Flexible add-ons tailored to traveler needs</li>
            </ul>

            <h3 className="text-xl font-bold text-[#005AA7] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>New York (JFK) → Barcelona (BCN)</li>
              <li>New York (JFK) → Paris Orly (ORY)</li>
              <li>Boston (BOS) → Madrid (MAD)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#005AA7] mt-8">
              Great for Budget-Conscious Explorers
            </h3>
            <p>
              LEVEL is perfect for students, families, or flexible professionals
              seeking affordable direct flights to Europe — without sacrificing
              comfort.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#005AA7] hover:bg-[#00375F] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call LEVEL Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

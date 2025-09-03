import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyLOTPolish() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#00205B] text-white overflow-hidden">
        {/* LOT Polish Airlines signature navy blue */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold break-words">
                CONNECTING AMERICA TO EUROPE VIA WARSAW – STAR ALLIANCE MEMBER
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly to Europe with{" "}
              <span className="text-[#FFD700] block md:inline">
                LOT Polish Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Book transatlantic flights from major U.S. cities with LOT Polish
              Airlines. Enjoy nonstop service to Poland and smooth connections
              to Europe, the Middle East, and beyond.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFD700] text-[#00205B] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                Explore LOT Routes
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Main Hub: Warsaw Chopin Airport (WAW)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Modern Boeing 787 Dreamliner fleet
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Member of Star Alliance with global benefits
              </div>
            </div>
          </div>

          {/* Right: Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Popular LOT Polish Airlines Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Warsaw (WAW)",
                    price: "$599",
                    details: "Nonstop • Dreamliner service • Daily departures",
                  },
                  {
                    route: "Chicago (ORD) → Krakow (KRK)",
                    price: "$629",
                    details: "Nonstop • Explore Poland's cultural capital",
                  },
                  {
                    route: "Miami (MIA) → Warsaw (WAW)",
                    price: "$645",
                    details: "Seasonal route • Ideal for family travel",
                  },
                  {
                    route: "Los Angeles (LAX) → Warsaw (WAW)",
                    price: "$689",
                    details:
                      "One of the longest LOT routes • In-flight Polish cuisine",
                  },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">{deal.details}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#FFD700]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-8 text-center">
            LOT Polish Airlines — Gateway to Central & Eastern Europe
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              LOT Polish Airlines is one of Europe’s oldest carriers and
              Poland’s national flag airline. Operating since 1929, LOT offers
              extensive transatlantic service with nonstop flights from the U.S.
              to Warsaw, Krakow, and more.
            </p>
            <p>
              With a modern Dreamliner fleet and over 120 destinations
              worldwide, LOT connects travelers to Europe, the Middle East,
              Asia, and Africa — all via its central hub in{" "}
              <strong>Warsaw Chopin Airport (WAW)</strong>.
            </p>

            <h3 className="text-xl font-bold text-[#00205B] mt-8">
              Why Fly with LOT Polish Airlines?
            </h3>
            <ul className="list-disc pl-6">
              <li>
                Nonstop flights from major U.S. cities to Warsaw and Krakow
              </li>
              <li>
                One of the youngest long-haul fleets in Europe (Boeing 787)
              </li>
              <li>Polish and international cuisine onboard</li>
              <li>Comfortable Economy Class and Business Class cabins</li>
              <li>Member of Star Alliance — earn/redeem miles worldwide</li>
              <li>Affordable fares with included checked baggage</li>
              <li>Excellent customer service and safety ratings</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#00205B] hover:bg-[#001a45] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call LOT Polish Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

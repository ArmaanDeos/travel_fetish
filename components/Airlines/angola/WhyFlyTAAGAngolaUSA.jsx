import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyTAAGAngolaUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#CC0000] text-white overflow-hidden">
        {/* TAAG Angola Red */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                ANGOLA'S FLAG CARRIER — CONNECTING AFRICA TO THE AMERICAS
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Discover African Connections with{" "}
              <span className="text-[#FFD700] block md:inline">
                TAAG Angola Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Experience Angola's national carrier connecting the U.S. to
              Southern Africa via its hub in Luanda, with convenient connections
              across the continent.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFD700] text-[#CC0000] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                View All Routes
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                U.S. Gateway: IAD (Washington Dulles)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Nonstop to Luanda (LAD)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Boeing 777 service to Africa
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Top TAAG Angola Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Washington (IAD) → Luanda (LAD)",
                    price: "$899",
                    details: "Nonstop • 12h 30m • Boeing 777-300ER",
                  },
                  {
                    route: "Washington (IAD) → Johannesburg (JNB)",
                    price: "$949",
                    details: "Via Luanda • Southern Africa gateway",
                  },
                  {
                    route: "Washington (IAD) → Cape Town (CPT)",
                    price: "$999",
                    details: "Via Luanda • Scenic destination",
                  },
                  {
                    route: "Washington (IAD) → São Tomé (TMS)",
                    price: "$849",
                    details: "Via Luanda • Island paradise",
                  },
                  {
                    route: "Washington (IAD) → Lisbon (LIS)",
                    price: "$799",
                    details: "Via Luanda • European connection",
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#CC0000] mb-8 text-center">
            TAAG Angola Airlines — Connecting America to Africa
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              TAAG Angola Airlines is Angola's flag carrier, operating from its
              hub at
              <strong> Quatro de Fevereiro Airport (LAD)</strong> in Luanda. The
              airline provides the only nonstop connection between the U.S. and
              Angola, serving as a strategic gateway to Southern Africa.
            </p>
            <p>
              With its modern Boeing 777 fleet, TAAG offers affordable fares
              between Washington Dulles and Africa, with convenient connections
              across the continent.
            </p>

            <h3 className="text-xl font-bold text-[#CC0000] mt-8">
              Why Fly with TAAG Angola Airlines?
            </h3>
            <ul className="list-disc pl-6">
              <li>
                Only nonstop flights from U.S. to Angola (Washington-Luanda)
              </li>
              <li>Modern Boeing 777-300ER aircraft</li>
              <li>Three-class service: Economy, Premium, and Business</li>
              <li>Strategic African hub with continental connections</li>
              <li>Generous baggage allowance (2 free checked bags)</li>
              <li>Competitive fares to Southern Africa</li>
              <li>Angolan hospitality with Portuguese/English-speaking crew</li>
              <li>Interline agreements with major global airlines</li>
            </ul>

            <h3 className="text-xl font-bold text-[#CC0000] mt-8">
              Fleet & Cabin Features
            </h3>
            <p>TAAG Angola Airlines operates a modern long-haul fleet:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boeing 777-300ER</strong>: For U.S. routes (310 seats)
              </li>
              <li>
                <strong>Boeing 737-700</strong>: For regional African routes
              </li>
            </ul>
            <p>
              Business Class features lie-flat seats on the 777, while Premium
              Economy offers extra legroom. All cabins include complimentary
              meals.
            </p>

            <h3 className="text-xl font-bold text-[#CC0000] mt-8">
              Popular Connecting Destinations
            </h3>
            <p>Through Luanda, passengers can connect to:</p>
            <ul className="list-disc pl-6">
              <li>Southern Africa: Johannesburg, Cape Town, Windhoek</li>
              <li>Central Africa: Kinshasa, Brazzaville, Libreville</li>
              <li>West Africa: Lagos, Accra, Abidjan</li>
              <li>Islands: São Tomé, Sal (Cape Verde)</li>
              <li>Europe: Lisbon, Paris</li>
            </ul>

            <h3 className="text-xl font-bold text-[#CC0000] mt-8">
              Luanda Stopover Opportunity
            </h3>
            <p>TAAG passengers can explore Angola's capital:</p>
            <ul className="list-disc pl-6">
              <li>Visit the stunning Mussulo Island beaches</li>
              <li>Explore Luanda's Portuguese colonial architecture</li>
              <li>
                Discover Kalandula Falls (Africa's second largest waterfall)
              </li>
              <li>Experience Angolan culture and cuisine</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#CC0000] hover:bg-[#A80000] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call TAAG Angola Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

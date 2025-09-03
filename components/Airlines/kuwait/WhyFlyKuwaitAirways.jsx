import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyKuwaitAirwaysUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#005F34] text-white overflow-hidden">
        {/* Kuwait Airways Green */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                KUWAIT'S FLAG CARRIER — CONNECTING EAST & WEST
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Discover Middle Eastern Hospitality with{" "}
              <span className="text-[#FFD700] block md:inline">
                Kuwait Airways
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Experience premium Middle Eastern travel with Kuwait Airways —
              connecting the U.S. to the Gulf region and beyond through its
              modern hub at Kuwait International Airport.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFD700] text-[#005F34] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                U.S. Gateways: JFK, LHR (via London)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Modern Boeing 777 & Airbus A330 fleet
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Free stopovers in Kuwait City
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Top Kuwait Airways Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Kuwait City (KWI)",
                    price: "$699",
                    details: "1-stop via London • Boeing 777 service",
                  },
                  {
                    route: "New York (JFK) → Dubai (DXB)",
                    price: "$749",
                    details: "Via Kuwait City • Competitive pricing",
                  },
                  {
                    route: "New York (JFK) → Riyadh (RUH)",
                    price: "$689",
                    details: "Convenient Middle East connections",
                  },
                  {
                    route: "New York (JFK) → Mumbai (BOM)",
                    price: "$799",
                    details: "Via Kuwait City • Premium cabin options",
                  },
                  {
                    route: "New York (JFK) → Bangkok (BKK)",
                    price: "$849",
                    details: "Asian gateway via Kuwait",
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#005F34] mb-8 text-center">
            Kuwait Airways — Gateway to the Middle East
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Kuwait Airways is the national carrier of Kuwait with its main hub
              at <strong>Kuwait International Airport (KWI)</strong>. The
              airline connects passengers between North America, Europe, the
              Middle East, Africa, and Asia with its modern fleet and renowned
              Arabian hospitality.
            </p>
            <p>
              While currently operating via London from New York, Kuwait Airways
              offers competitive pricing to destinations across the Gulf region
              and beyond, with plans to expand its U.S. network in coming years.
            </p>

            <h3 className="text-xl font-bold text-[#005F34] mt-8">
              Why Fly with Kuwait Airways?
            </h3>
            <ul className="list-disc pl-6">
              <li>Affordable fares to Middle East and South Asia</li>
              <li>Modern fleet of Boeing 777s and Airbus A330s</li>
              <li>Three-class service: Economy, Premium, First Class</li>
              <li>Strategic Kuwait hub for Middle East connections</li>
              <li>Free stopovers in Kuwait City</li>
              <li>Generous baggage allowance (2 free checked bags)</li>
              <li>Arabic hospitality with multilingual crew</li>
              <li>Oneworld alliance partner benefits</li>
              <li>Complimentary meals and entertainment on all flights</li>
            </ul>

            <h3 className="text-xl font-bold text-[#005F34] mt-8">
              Fleet & Cabin Features
            </h3>
            <p>
              Kuwait Airways operates one of the most modern fleets in the
              Middle East:
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boeing 777-300ER</strong>: 3-class configuration with
                First Class suites
              </li>
              <li>
                <strong>Airbus A330-800neo</strong>: Newest aircraft with
                premium cabins
              </li>
              <li>
                <strong>Airbus A320neo</strong>: For regional routes
              </li>
            </ul>
            <p>
              First Class features lie-flat seats, while Premium Economy offers
              extra legroom. All cabins include personal entertainment systems
              with Western and Arabic content.
            </p>

            <h3 className="text-xl font-bold text-[#005F34] mt-8">
              Popular Connecting Destinations
            </h3>
            <p>
              Through Kuwait International Airport, passengers can connect to:
            </p>
            <ul className="list-disc pl-6">
              <li>Gulf cities: Dubai, Doha, Riyadh, Jeddah</li>
              <li>Middle East: Beirut, Amman, Cairo, Istanbul</li>
              <li>South Asia: Delhi, Mumbai, Karachi, Dhaka</li>
              <li>Southeast Asia: Bangkok, Kuala Lumpur, Manila</li>
              <li>European cities: London, Paris, Frankfurt, Rome</li>
            </ul>

            <h3 className="text-xl font-bold text-[#005F34] mt-8">
              Kuwait Stopover Program
            </h3>
            <p>
              Kuwait Airways offers free stopovers in Kuwait City, allowing
              passengers to explore this Gulf destination. Highlights include:
            </p>
            <ul className="list-disc pl-6">
              <li>Visit the iconic Kuwait Towers</li>
              <li>Explore the Grand Mosque</li>
              <li>Shop at The Avenues (Middle East's largest mall)</li>
              <li>Experience traditional souks and modern architecture</li>
              <li>Special hotel rates for transit passengers</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#005F34] hover:bg-[#004427] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Kuwait Airways Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

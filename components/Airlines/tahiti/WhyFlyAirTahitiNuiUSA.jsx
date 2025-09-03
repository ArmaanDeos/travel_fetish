import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyAirTahitiNuiUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#003580] text-white overflow-hidden">
        {/* Air Tahiti Nui Blue */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                TAHITI'S FLAG CARRIER — FLY TO PARADISE
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Escape to French Polynesia with{" "}
              <span className="text-[#D4AF37] block md:inline">
                Air Tahiti Nui
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Experience the magic of Tahiti with French Polynesia's
              international airline, connecting the U.S. to paradise with
              award-winning service and Polynesian hospitality.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#D4AF37] text-[#003580] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2" />
                U.S. Gateways: LAX, SEA, PPT (Papeete)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2" />
                Nonstop from Los Angeles (8h flight)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2" />
                Free stopovers in Tahiti
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#D4AF37]" />
                Top Air Tahiti Nui Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Los Angeles (LAX) → Papeete (PPT)",
                    price: "$799",
                    details: "Nonstop • 8h • Boeing 787 Dreamliner",
                  },
                  {
                    route: "Seattle (SEA) → Papeete (PPT)",
                    price: "$849",
                    details: "Seasonal • 10h • New route",
                  },
                  {
                    route: "Los Angeles (LAX) → Bora Bora (BOB)",
                    price: "$899",
                    details: "Via Papeete • Most romantic destination",
                  },
                  {
                    route: "Los Angeles (LAX) → Auckland (AKL)",
                    price: "$949",
                    details: "Via Papeete • Seamless connections",
                  },
                  {
                    route: "Los Angeles (LAX) → Sydney (SYD)",
                    price: "$999",
                    details: "Via Papeete • Pacific Island gateway",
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
                      <p className="text-2xl font-bold text-[#D4AF37]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#003580] mb-8 text-center">
            Air Tahiti Nui — Your Gateway to French Polynesia
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Air Tahiti Nui is the flag carrier of French Polynesia, operating
              from its hub at <strong>Faa'a International Airport (PPT)</strong>{" "}
              in Papeete, Tahiti. The airline specializes in connecting North
              America to the breathtaking islands of French Polynesia and beyond
              with its distinctive floral-liveried Boeing 787 Dreamliners.
            </p>
            <p>
              Renowned for its Polynesian hospitality, Air Tahiti Nui offers
              nonstop flights from Los Angeles to Tahiti, with connections to
              Bora Bora, Moorea, and other South Pacific destinations.
            </p>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Why Fly with Air Tahiti Nui?
            </h3>
            <ul className="list-disc pl-6">
              <li>
                Only nonstop flights from U.S. mainland to Tahiti (8 hours)
              </li>
              <li>Modern Boeing 787 Dreamliner fleet</li>
              <li>Two-class service: Moana (Economy) and Poerava (Business)</li>
              <li>Free stopovers in Tahiti (extend your paradise vacation)</li>
              <li>Generous baggage allowance (2 free checked bags)</li>
              <li>Authentic Polynesian hospitality and cuisine</li>
              <li>Partner with Air France, Qantas, and American Airlines</li>
              <li>Special vacation packages including overwater bungalows</li>
            </ul>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Fleet & Cabin Features
            </h3>
            <p>Air Tahiti Nui operates an all-Boeing 787 Dreamliner fleet:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boeing 787-9 Dreamliner</strong>: 294 seats (30
                Business, 264 Economy)
              </li>
            </ul>
            <p>
              Business Class features lie-flat seats with Tahitian-inspired
              designs, while Economy includes personal entertainment and
              complimentary meals featuring local flavors.
            </p>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Popular Connecting Destinations
            </h3>
            <p>Through Papeete, passengers can connect to:</p>
            <ul className="list-disc pl-6">
              <li>French Polynesia: Bora Bora, Moorea, Raiatea</li>
              <li>Pacific Islands: Auckland, Sydney, Noumea</li>
              <li>Asia: Tokyo (seasonal)</li>
              <li>Europe: Paris (via Los Angeles)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Tahiti Stopover Program
            </h3>
            <p>
              Air Tahiti Nui encourages travelers to enjoy a free stopover in
              Tahiti:
            </p>
            <ul className="list-disc pl-6">
              <li>
                Stay at luxury resorts like Bora Bora's overwater bungalows
              </li>
              <li>Explore Moorea's stunning lagoons and mountains</li>
              <li>Experience authentic Polynesian culture and dance</li>
              <li>Special honeymoon and vacation packages available</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#003580] hover:bg-[#00255C] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Air Tahiti Nui Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

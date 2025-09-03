import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyCondor() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#0D5BA6] text-white overflow-hidden">
        {/* Condor Blue */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                GERMANY'S PREMIUM LEISURE AIRLINE — PART OF ATTICO GROUP
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              European Travel Made Easy with{" "}
              <span className="text-[#FFCC00] block md:inline">
                Condor Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Experience affordable luxury with Condor Airlines — Germany's
              favorite leisure carrier offering seasonal flights from the U.S.
              to Europe's top vacation destinations with award-winning service.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFCC00] text-[#0D5BA6] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#FFCC00] rounded-full mr-2" />
                U.S. Gateways: JFK, EWR, SEA, LAX, LAS, PHL, MSP, DFW
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFCC00] rounded-full mr-2" />
                Premium Economy with lie-flat seats available
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFCC00] rounded-full mr-2" />
                Free stopovers in Frankfurt (FRA)
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFCC00]" />
                Top Condor Airlines Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Frankfurt (FRA)",
                    price: "$499",
                    details: "Seasonal • Boeing 767 • Night flights",
                  },
                  {
                    route: "Seattle (SEA) → Frankfurt (FRA)",
                    price: "$579",
                    details: "Summer seasonal • New A330neo service",
                  },
                  {
                    route: "Los Angeles (LAX) → Munich (MUC)",
                    price: "$549",
                    details: "3x weekly • Premium cabin options",
                  },
                  {
                    route: "Las Vegas (LAS) → Frankfurt (FRA)",
                    price: "$529",
                    details: "Weekly service • Popular vacation route",
                  },
                  {
                    route: "Philadelphia (PHL) → Berlin (BER)",
                    price: "$599",
                    details: "Summer only • Unique direct route",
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
                      <p className="text-2xl font-bold text-[#FFCC00]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D5BA6] mb-8 text-center">
            Condor Airlines — Germany's Leisure Travel Specialist
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Condor Airlines is Germany's leading leisure carrier with over 60
              years of experience in vacation travel. Operating from its main
              hub at <strong>Frankfurt Airport (FRA)</strong>, Condor connects
              North America to Europe's most popular tourist destinations with a
              fleet of modern Airbus A330neo and Boeing 767 aircraft.
            </p>
            <p>
              Known for its distinctive yellow bird livery, Condor offers
              affordable transatlantic flights with German efficiency and
              hospitality. The airline specializes in seasonal routes to
              vacation hotspots across Germany, Spain, Greece, and beyond.
            </p>

            <h3 className="text-xl font-bold text-[#0D5BA6] mt-8">
              Why Fly with Condor Airlines?
            </h3>
            <ul className="list-disc pl-6">
              <li>Seasonal nonstop flights from 8+ U.S. cities to Europe</li>
              <li>New Airbus A330neo fleet with premium cabin options</li>
              <li>Affordable fares with optional upgrades</li>
              <li>Frankfurt hub connects to 100+ European destinations</li>
              <li>Free stopover program in Frankfurt</li>
              <li>Three-class service: Economy, Premium, Business</li>
              <li>German hospitality with multilingual crew</li>
              <li>
                Partner airline with Lufthansa and other Star Alliance members
              </li>
              <li>Special vacation packages including hotels and transfers</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0D5BA6] mt-8">
              Condor's Fleet & Cabin Features
            </h3>
            <p>
              Condor operates one of the most modern fleets across the Atlantic:
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Airbus A330-900neo</strong>: 310 seats (30 Business, 64
                Premium, 216 Economy)
              </li>
              <li>
                <strong>Boeing 767-300ER</strong>: 259 seats (18 Business, 35
                Premium, 206 Economy)
              </li>
            </ul>
            <p>
              Business Class features lie-flat seats on long-haul routes, while
              Premium Economy offers extra legroom and enhanced service. All
              cabins include personal entertainment systems and complimentary
              meals.
            </p>

            <h3 className="text-xl font-bold text-[#0D5BA6] mt-8">
              Popular Connecting Destinations
            </h3>
            <p>Through Frankfurt, Condor offers easy connections to:</p>
            <ul className="list-disc pl-6">
              <li>Mediterranean hotspots: Mallorca, Crete, Rhodes</li>
              <li>German cities: Berlin, Hamburg, Düsseldorf</li>
              <li>Scandinavia: Oslo, Stockholm, Copenhagen</li>
              <li>Eastern Europe: Prague, Budapest, Krakow</li>
              <li>African vacation destinations: Mombasa, Zanzibar</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#0D5BA6] hover:bg-[#094980] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Condor Airlines Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

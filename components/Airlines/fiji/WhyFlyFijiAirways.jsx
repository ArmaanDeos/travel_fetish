import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyFijiAirwaysUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#ED1C24] text-white overflow-hidden">
        {/* Fiji Airways Red */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                FIJI'S FLAG CARRIER — CONNECTING THE PACIFIC TO THE WORLD
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly to Paradise with{" "}
              <span className="text-white block md:inline">Fiji Airways</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Experience the warmth of Fijian hospitality with Fiji Airways —
              connecting the U.S. to the South Pacific, Australia, and New
              Zealand via Nadi International Airport.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#0D5BA6] text-[#ED1C24] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#0D5BA6] rounded-full mr-2" />
                U.S. Gateways: LAX, SFO, HNL
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#0D5BA6] rounded-full mr-2" />
                Nonstop to Nadi (NAN) from Los Angeles
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#0D5BA6] rounded-full mr-2" />
                Free stopovers in Fiji
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#0D5BA6]" />
                Top Fiji Airways Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Los Angeles (LAX) → Nadi (NAN)",
                    price: "$699",
                    details: "Nonstop • 10h 30m • Boeing 737 MAX 8",
                  },
                  {
                    route: "San Francisco (SFO) → Nadi (NAN)",
                    price: "$749",
                    details: "Seasonal • 11h • Airbus A330",
                  },
                  {
                    route: "Honolulu (HNL) → Nadi (NAN)",
                    price: "$599",
                    details: "5x weekly • 5h 30m • Pacific Island gateway",
                  },
                  {
                    route: "Los Angeles (LAX) → Sydney (SYD)",
                    price: "$899",
                    details: "Via Nadi • Seamless connections",
                  },
                  {
                    route: "Los Angeles (LAX) → Auckland (AKL)",
                    price: "$849",
                    details: "Via Nadi • Competitive pricing",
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
                      <p className="text-2xl font-bold text-[#0D5BA6]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#ED1C24] mb-8 text-center">
            Fiji Airways — Your Gateway to the South Pacific
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Fiji Airways is the national airline of Fiji, operating from its
              hub at
              <strong> Nadi International Airport (NAN)</strong>. The airline
              connects the U.S. to Fiji, Australia, New Zealand, and other
              Pacific Islands with its modern fleet and renowned Fijian
              hospitality.
            </p>
            <p>
              Known for its friendly service and tropical vibe, Fiji Airways
              offers nonstop flights from Los Angeles to Nadi, with connecting
              options to Sydney, Auckland, and other destinations.
            </p>

            <h3 className="text-xl font-bold text-[#ED1C24] mt-8">
              Why Fly with Fiji Airways?
            </h3>
            <ul className="list-disc pl-6">
              <li>Nonstop flights from Los Angeles to Fiji (10.5 hours)</li>
              <li>Modern fleet including Boeing 737 MAX and Airbus A330</li>
              <li>Two-class service: Economy and Business Class</li>
              <li>Free stopovers in Fiji (extend your vacation)</li>
              <li>Generous baggage allowance (2 free checked bags)</li>
              <li>Fijian hospitality with complimentary meals and drinks</li>
              <li>Pacific Island expertise with seamless connections</li>
              <li>Partner with Qantas and American Airlines</li>
            </ul>

            <h3 className="text-xl font-bold text-[#ED1C24] mt-8">
              Fleet & Cabin Features
            </h3>
            <p>
              Fiji Airways operates a modern fleet optimized for Pacific travel:
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Airbus A330-200/300</strong>: For long-haul routes with
                lie-flat Business Class
              </li>
              <li>
                <strong>Boeing 737 MAX 8</strong>: For regional and transpacific
                flights
              </li>
            </ul>
            <p>
              Business Class features lie-flat seats on long-haul routes, while
              Economy includes personal entertainment and complimentary meals.
            </p>

            <h3 className="text-xl font-bold text-[#ED1C24] mt-8">
              Popular Connecting Destinations
            </h3>
            <p>Through Nadi, passengers can connect to:</p>
            <ul className="list-disc pl-6">
              <li>Australia: Sydney, Melbourne, Brisbane</li>
              <li>New Zealand: Auckland, Christchurch, Wellington</li>
              <li>Pacific Islands: Samoa, Tonga, Vanuatu, Cook Islands</li>
              <li>Asia: Singapore, Hong Kong (seasonal)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#ED1C24] mt-8">
              Fiji Stopover Program
            </h3>
            <p>
              Fiji Airways encourages travelers to enjoy a free stopover in
              Fiji:
            </p>
            <ul className="list-disc pl-6">
              <li>Relax at luxury resorts like the Yasawa Islands</li>
              <li>Explore the Mamanuca Islands (famous for "Cast Away")</li>
              <li>Experience Fijian culture and diving adventures</li>
              <li>Special hotel and tour packages for transit passengers</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#ED1C24] hover:bg-[#C5111E] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Fiji Airways Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

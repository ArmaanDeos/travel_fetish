import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyQatarAirways() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#5C0A29] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#BFA145]" />
              <span className="text-sm font-semibold">
                WORLD’S BEST AIRLINE EXPERIENCE
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Elevate Your Journey with{" "}
              <span className="text-[#BFA145]">Qatar Airways</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Discover world-class comfort and service from U.S. gateways to
              Doha and over 160 global destinations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#BFA145] hover:bg-[#a98f3e] text-[#5C0A29] font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg border-2 border-white">
                View Route Map
              </button>
            </div>
            <div className="mt-6 flex items-center text-sm">
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#BFA145] rounded-full mr-2"></div>
                <span>Doha Hamad Hub</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#BFA145] rounded-full mr-2"></div>
                <span>Global 5-Star Airline</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#BFA145] rounded-full mr-2"></div>
                <span>Qsuite Business Class</span>
              </div>
            </div>
          </div>

          {/* Routes Section */}
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#BFA145]" />
                Featured Qatar Airways Routes
              </h3>
              <div className="space-y-4">
                {[
                  { route: "JFK → Doha (DOH)", price: "$725", time: "Nonstop" },
                  { route: "ORD → Doha (DOH)", price: "$749", time: "Nonstop" },
                  { route: "DFW → Doha (DOH)", price: "$759", time: "Nonstop" },
                  { route: "ATL → Doha (DOH)", price: "$735", time: "1 Stop" },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">{deal.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#BFA145]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#BFA145]">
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

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#5C0A29] mb-8 text-center">
              Qatar Airways — Excellence from Takeoff to Landing
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Qatar Airways offers unmatched luxury and connectivity from the
                United States to destinations across Asia, Africa, Europe, and
                the Middle East via its award-winning hub in Doha.
              </p>
              <p>
                Serving major U.S. cities such as{" "}
                <strong>New York (JFK)</strong>, <strong>Chicago (ORD)</strong>,{" "}
                <strong>Dallas (DFW)</strong>, and{" "}
                <strong>Atlanta (ATL)</strong>, Qatar Airways is a
                Skytrax-certified 5-star airline.
              </p>

              <h3 className="text-xl font-bold text-[#5C0A29] mt-8">
                Why Choose Qatar Airways?
              </h3>
              <p>
                Fly in Qsuite Business Class — voted the world’s best. Enjoy
                gourmet meals, lie-flat beds, and elite entertainment on one of
                the youngest fleets in the sky.
              </p>

              <ul className="list-disc pl-6">
                <li>Global reach to 160+ cities</li>
                <li>One of the youngest and most efficient fleets</li>
                <li>Hamad International — #1 airport in the world</li>
                <li>Best Business Class (Skytrax)</li>
              </ul>

              <h3 className="text-xl font-bold text-[#5C0A29] mt-8">
                Book with Peace of Mind
              </h3>
              <p>
                With a legacy of excellence and hospitality, Qatar Airways
                delivers a truly premium experience for global travelers.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#5C0A29] mb-4 hover:bg-[#4a081f] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Speak to a Qatar Airways Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

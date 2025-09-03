import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyUnitedAirlines() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#005DAA] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          {/* Left Column */}
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6 mx-auto md:mx-0">
              <ShieldCheck className="w-5 h-5 mr-2 text-yellow-300" />
              <span className="text-sm font-semibold">
                AMERICA’S PREMIER GLOBAL CARRIER
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly with <span className="text-yellow-300">United Airlines</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-lg mx-auto md:mx-0">
              Seamless service from United’s major U.S. hubs to destinations in
              Europe, Asia, Latin America, and across the Pacific.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg border-2 border-white">
                View Route Map
              </button>
            </div>

            <div className="mt-6 flex flex-wrap justify-center md:justify-start text-sm gap-4">
              {[
                "Chicago O’Hare (ORD) Hub",
                "Newark Liberty (EWR) Hub",
                "Denver International (DEN) Hub",
                "Star Alliance Member",
              ].map((hub, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-300 rounded-full mr-2"></div>
                  <span>{hub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="md:w-1/2 w-full">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-yellow-300" />
                Popular United Airlines Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "EWR → London Heathrow (LHR)",
                    price: "$512",
                    time: "Nonstop",
                  },
                  {
                    route: "SFO → Tokyo Narita (NRT)",
                    price: "$749",
                    time: "Nonstop",
                  },
                  {
                    route: "ORD → Frankfurt (FRA)",
                    price: "$689",
                    time: "Nonstop",
                  },
                  {
                    route: "DEN → Honolulu (HNL)",
                    price: "$422",
                    time: "Nonstop",
                  },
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
                      <p className="text-2xl font-bold text-yellow-300">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-yellow-300">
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#005DAA] mb-8 text-center">
              United Airlines — Connecting the World from the U.S.
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                United Airlines offers unmatched global connectivity through its
                major hubs, providing direct flights to Europe, Asia, Latin
                America, and beyond.
              </p>
              <p>
                With key operations in Chicago, Newark, San Francisco, Denver,
                Houston, and Washington D.C., United ensures smooth travel from
                coast to coast — and across continents.
              </p>

              <h3 className="text-xl font-bold text-[#005DAA] mt-8">
                Fly United — Comfort Meets Innovation
              </h3>
              <p>
                Enjoy modern aircraft, high-speed Wi-Fi, and a variety of cabins
                including United Polaris® Business, Premium Plus®, and Economy.
              </p>

              <ul className="list-disc pl-6">
                <li>Nonstop flights to 300+ destinations globally</li>
                <li>Star Alliance Member with global reach</li>
                <li>Extensive U.S. and international route network</li>
                <li>24/7 customer support with flexible fares</li>
              </ul>

              <h3 className="text-xl font-bold text-[#005DAA] mt-8">
                Your Journey, Our Priority
              </h3>
              <p>
                Whether you’re flying for business or leisure, United Airlines
                combines reliability, convenience, and premium service to get
                you there smoothly.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#005DAA] hover:bg-[#004a8c] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
                >
                  Speak to a United Airlines Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

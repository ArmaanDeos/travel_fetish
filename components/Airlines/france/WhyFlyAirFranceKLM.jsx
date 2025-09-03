import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyAirFranceKLM() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#002157] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#00A1DE]" />
              <span className="text-sm font-semibold">
                EUROPE’S PREMIER AIRLINE GROUP
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly with <span className="text-[#00A1DE]">Air France & KLM</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Experience world-class service and seamless European connections
              from the U.S. via Paris and Amsterdam.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#00A1DE] hover:bg-[#0090c5] text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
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
                <div className="w-2 h-2 bg-[#00A1DE] rounded-full mr-2"></div>
                <span>Paris CDG & Amsterdam AMS Hubs</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#00A1DE] rounded-full mr-2"></div>
                <span>SkyTeam Alliance Member</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#00A1DE] rounded-full mr-2"></div>
                <span>Dual Gateway Access</span>
              </div>
            </div>
          </div>

          {/* Right Side Routes */}
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#00A1DE]" />
                Featured Routes to Europe
              </h3>
              <div className="space-y-4">
                {[
                  { route: "JFK → Paris CDG", price: "$589", time: "Nonstop" },
                  {
                    route: "ATL → Amsterdam AMS",
                    price: "$615",
                    time: "Nonstop",
                  },
                  { route: "LAX → Paris CDG", price: "$648", time: "Nonstop" },
                  {
                    route: "ORD → Amsterdam AMS",
                    price: "$632",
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
                      <p className="text-2xl font-bold text-[#00A1DE]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#00A1DE]">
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#002157] mb-8 text-center">
              Air France–KLM: Your European Connection
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                As a leading European airline group, Air France and KLM operate
                extensive transatlantic services to Paris and Amsterdam from key
                U.S. cities.
              </p>
              <p>
                With convenient hubs at{" "}
                <strong>Paris Charles de Gaulle (CDG)</strong> and{" "}
                <strong>Amsterdam Schiphol (AMS)</strong>, passengers enjoy
                smooth transfers to cities across Europe, Africa, the Middle
                East, and Asia.
              </p>

              <h3 className="text-xl font-bold text-[#002157] mt-8">
                Fly the French & Dutch Way
              </h3>
              <p>
                Whether flying with Air France or KLM, enjoy top-tier amenities,
                comfortable cabins, award-winning catering, and dedicated
                international service.
              </p>

              <ul className="list-disc pl-6">
                <li>Direct flights to Paris and Amsterdam</li>
                <li>Access over 250 destinations worldwide</li>
                <li>SkyTeam global alliance member</li>
                <li>Comfortable long-haul aircraft (Boeing 787, A350)</li>
              </ul>

              <h3 className="text-xl font-bold text-[#002157] mt-8">
                Trusted Transatlantic Service
              </h3>
              <p>
                Fly with confidence, efficiency, and European style with Air
                France–KLM — a bridge between North America and Europe.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#002157] mb-4 hover:bg-[#001843] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Talk to a Europe Travel Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

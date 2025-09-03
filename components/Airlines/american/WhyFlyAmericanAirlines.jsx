import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyAmericanAirlines() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#B7312C] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#0078D2]" />
              <span className="text-sm font-semibold">
                AAdvantage® Member Benefits
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly with Confidence —{" "}
              <span className="text-[#0078D2]">American Airlines</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Explore North America and beyond with the largest airline in the
              world—connecting 350+ destinations globally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#0078D2] hover:bg-[#005fa9] text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg border-2 border-white">
                View Top Routes
              </button>
            </div>
            <div className="mt-6 flex items-center text-sm">
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#0078D2] rounded-full mr-2"></div>
                <span>DFW, MIA, CLT Hubs</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#0078D2] rounded-full mr-2"></div>
                <span>OneWorld Alliance</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#0078D2] rounded-full mr-2"></div>
                <span>Global Reach, Local Touch</span>
              </div>
            </div>
          </div>

          {/* Routes Section */}
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#0078D2]" />
                Popular American Airlines Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "JFK → Miami (MIA)",
                    price: "$129",
                    time: "Nonstop",
                  },
                  {
                    route: "DFW → Los Angeles (LAX)",
                    price: "$169",
                    time: "Nonstop",
                  },
                  {
                    route: "MIA → Bogotá (BOG)",
                    price: "$289",
                    time: "Nonstop",
                  },
                  {
                    route: "CLT → London (LHR)",
                    price: "$529",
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
                      <p className="text-2xl font-bold text-[#0078D2]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#0078D2]">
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#B7312C] mb-8 text-center">
              American Airlines — Your Gateway to the Americas and Beyond
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                American Airlines offers unparalleled access across the U.S.,
                Latin America, the Caribbean, and Europe, through its expansive
                network and world-class fleet.
              </p>
              <p>
                Major hubs include <strong>Dallas/Fort Worth (DFW)</strong>,{" "}
                <strong>Miami (MIA)</strong>, <strong>Charlotte (CLT)</strong>,
                and <strong>Chicago (ORD)</strong>.
              </p>

              <h3 className="text-xl font-bold text-[#B7312C] mt-8">
                Why Choose American Airlines?
              </h3>
              <p>
                From Admirals Club® lounges to lie-flat seats and upgraded
                inflight dining, enjoy premium travel every step of the way.
              </p>

              <ul className="list-disc pl-6">
                <li>AAdvantage® loyalty program for miles & upgrades</li>
                <li>OneWorld global partner network</li>
                <li>Free entertainment & Wi-Fi on select routes</li>
                <li>World-class business class product</li>
              </ul>

              <h3 className="text-xl font-bold text-[#B7312C] mt-8">
                Plan, Fly & Save with Confidence
              </h3>
              <p>
                Whether it’s a weekend getaway or a long-haul journey, American
                Airlines ensures comfort, connectivity, and competitive pricing.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#B7312C] mb-4 hover:bg-[#8d231f] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Book with American Airlines Today
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyZIPAIRTokyoUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#1B365D] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                DIGITAL-FIRST — JAPAN'S NEXT-GEN LOW-COST AIRLINE
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Affordable Luxury to Tokyo with{" "}
              <span className="text-[#8CCBEA] block md:inline">ZIPAIR</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              ZIPAIR Tokyo offers non-stop, low-cost flights between the U.S.
              and Japan with customizable services, lie-flat seats, and sleek,
              digital convenience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#8CCBEA] text-[#1B365D] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg border-2 border-white transition-colors">
                View All Routes
              </button>
            </div>

            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#8CCBEA] rounded-full mr-2" />
                U.S. Hubs: Los Angeles (LAX), San José (SJC), Honolulu (HNL)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#8CCBEA] rounded-full mr-2" />
                Destination: Tokyo Narita (NRT)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#8CCBEA] rounded-full mr-2" />
                Fleet: Boeing 787 Dreamliner
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#8CCBEA]" />
                Top ZIPAIR Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Los Angeles (LAX) → Tokyo Narita (NRT)",
                    price: "$510",
                    details: "Wide-body Dreamliner • Optional lie-flat seats",
                  },
                  {
                    route: "San José (SJC) → Tokyo Narita (NRT)",
                    price: "$560",
                    details: "Direct tech corridor route • Wi-Fi onboard",
                  },
                  {
                    route: "Honolulu (HNL) → Tokyo Narita (NRT)",
                    price: "$470",
                    details: "Great for leisure travel • On-demand meals",
                  },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">{deal.details}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#8CCBEA]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B365D] mb-8 text-center">
            ZIPAIR Tokyo — Smart, Sleek, and Surprisingly Affordable
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              ZIPAIR Tokyo is Japan’s newest international airline, offering
              flexible, ultra-modern service at low-cost fares. With direct
              flights from the U.S. to Tokyo, passengers enjoy digital booking,
              lie-flat options, and a calm, minimalist onboard experience.
            </p>

            <h3 className="text-xl font-bold text-[#1B365D] mt-8">
              Why Choose ZIPAIR?
            </h3>
            <ul className="list-disc pl-6">
              <li>Customizable service: pay only for what you need</li>
              <li>Spacious cabins on Boeing 787 Dreamliners</li>
              <li>Comfortable lie-flat seat upgrade available</li>
              <li>All-digital check-in and in-flight service model</li>
              <li>Excellent value for direct transpacific travel</li>
              <li>Wi-Fi, power outlets, and modern interior design</li>
            </ul>

            <h3 className="text-xl font-bold text-[#1B365D] mt-8">
              Fleet & Amenities
            </h3>
            <p>ZIPAIR operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boeing 787-8 Dreamliner</strong>: Quiet and fuel
                efficient
              </li>
              <li>Smart onboard interface with digital menus</li>
              <li>On-demand entertainment, meals, and Wi-Fi</li>
            </ul>

            <h3 className="text-xl font-bold text-[#1B365D] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>Los Angeles (LAX) → Tokyo Narita (NRT)</li>
              <li>San José (SJC) → Tokyo Narita (NRT)</li>
              <li>Honolulu (HNL) → Tokyo Narita (NRT)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#1B365D] mt-8">
              Ideal for Business, Tech, and Family Travelers
            </h3>
            <p>
              Whether you're flying for business in Tokyo, visiting family, or
              discovering Japan, ZIPAIR offers a seamless and economical
              long-haul travel experience with a modern Japanese touch.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#1B365D] hover:bg-[#122648] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call ZIPAIR Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

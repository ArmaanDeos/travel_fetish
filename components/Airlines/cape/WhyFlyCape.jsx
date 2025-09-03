import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyCapeAir() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#003F87] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Side Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFD700]" />
              <span className="text-sm font-semibold break-words">
                CONNECTING COMMUNITIES ACROSS THE NORTHEAST & CARIBBEAN
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Island Hops & Coastal Flights{" "}
              <span className="text-[#FFD700] block md:inline">
                with Cape Air
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Cape Air links hard-to-reach destinations with efficient,
              short-haul service across the Northeast, Midwest, and Caribbean.
            </p>

            {/* Call-to-action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-[#FFD700] hover:bg-[#e6c600] text-[#003F87] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                View Destinations
              </button>
            </div>

            {/* Feature Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Cape Cod’s Home Airline
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Year-Round Caribbean Service
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Pilatus PC-12 & Cessna Fleet
              </div>
            </div>
          </div>

          {/* Right Side: Route Samples */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Popular Cape Air Routes
              </h3>
              <div className="space-y-4">
                {[
                  { route: "Boston (BOS) → Nantucket (ACK)", price: "$89" },
                  { route: "San Juan (SJU) → St. Thomas (STT)", price: "$99" },
                  {
                    route: "Hyannis (HYA) → Martha’s Vineyard (MVY)",
                    price: "$79",
                  },
                  { route: "St. Croix (STX) → Tortola (EIS)", price: "$109" },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">Nonstop</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#FFD700]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#FFD700]">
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
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003F87] mb-8 text-center">
            Cape Air — Serving Islands & Communities Since 1989
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Cape Air is one of the largest independent regional airlines in
              the U.S., offering scheduled flights to more than 30 destinations
              across the Northeast, Midwest, Montana, and Caribbean.
            </p>

            <p>
              With a reputation for personal service and convenience, Cape Air
              specializes in connecting smaller airports to major hubs, making
              them a go-to carrier for leisure and island travelers.
            </p>

            <h3 className="text-xl font-bold text-[#003F87] mt-8">
              Key Hub Locations
            </h3>
            <ul className="list-disc pl-6">
              <li>Boston Logan International Airport (BOS)</li>
              <li>San Juan Luis Muñoz Marín Airport (SJU)</li>
              <li>Hyannis Barnstable Municipal Airport (HYA)</li>
              <li>St. Thomas Cyril E. King Airport (STT)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#003F87] mt-8">
              Why Fly Cape Air?
            </h3>
            <ul className="list-disc pl-6">
              <li>Daily flights to islands and hard-to-reach airports</li>
              <li>Quick boarding and personal service</li>
              <li>Accessible charter options for private groups</li>
              <li>Seamless Alaska, JetBlue, and United connections</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#003F87] hover:bg-[#1455a3] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Cape Air Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

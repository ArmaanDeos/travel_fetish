import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyHorizon() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#005596] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Side */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFCE00]" />
              <span className="text-sm font-semibold break-words">
                ALASKA AIRLINES REGIONAL PARTNER
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Regional Flights with Horizon{" "}
              <span className="text-[#FFCE00] block md:inline">
                Powered by Alaska
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Horizon Air connects Pacific Northwest and West Coast cities with
              short-haul flights under the trusted Alaska Airlines brand.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-[#FFCE00] hover:bg-[#e6b800] text-[#005596] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                Explore Routes
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFCE00] rounded-full mr-2" />
                Focused on West Coast Travel
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFCE00] rounded-full mr-2" />
                Q400 & Embraer E175 Aircraft
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFCE00] rounded-full mr-2" />
                Operated for Alaska Airlines
              </div>
            </div>
          </div>

          {/* Right Side Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFCE00]" />
                Popular Horizon Air Routes
              </h3>
              <div className="space-y-4">
                {[
                  { route: "Seattle (SEA) → Spokane (GEG)", price: "$99" },
                  { route: "Portland (PDX) → Boise (BOI)", price: "$89" },
                  { route: "San Jose (SJC) → Redmond (RDM)", price: "$115" },
                  { route: "Eugene (EUG) → Seattle (SEA)", price: "$109" },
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
                      <p className="text-2xl font-bold text-[#FFCE00]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#FFCE00]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#005596] mb-8 text-center">
            Horizon Air — Connecting the Pacific Northwest
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Horizon Air, a wholly owned subsidiary of Alaska Air Group,
              delivers dependable regional service across the western U.S. under
              the Alaska Airlines brand. Known for their punctuality and smooth
              connections, Horizon ensures reliable, short-haul travel.
            </p>

            <p>
              With operations centered in the Pacific Northwest, Horizon Air
              helps travelers reach secondary cities from major hubs with ease
              and speed.
            </p>

            <h3 className="text-xl font-bold text-[#005596] mt-8">
              Horizon Hub Airports
            </h3>
            <ul className="list-disc pl-6">
              <li>Seattle-Tacoma International Airport (SEA)</li>
              <li>Portland International Airport (PDX)</li>
              <li>Boise Airport (BOI)</li>
              <li>Spokane International Airport (GEG)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#005596] mt-8">
              Why Choose Horizon
            </h3>
            <ul className="list-disc pl-6">
              <li>Free onboard snacks and beverages</li>
              <li>Power outlets on most aircraft</li>
              <li>Alaska Mileage Plan points eligible</li>
              <li>Known for reliability and on-time performance</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#005596] hover:bg-[#0a6eb4] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Horizon Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

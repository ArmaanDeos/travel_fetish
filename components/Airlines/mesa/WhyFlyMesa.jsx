import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyMesa() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#004F71] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Column */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFD400]" />
              <span className="text-sm font-semibold break-words">
                UNITED EXPRESS & AMERICAN EAGLE REGIONAL PARTNER
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly Regional with Mesa{" "}
              <span className="text-[#FFD400] block md:inline">
                Powered by the Majors
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Mesa Airlines connects America's heartland to key hubs via
              reliable short-haul service under the United Express and American
              Eagle brands.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-[#FFD400] hover:bg-[#e6c000] text-[#004F71] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                Explore Routes
              </button>
            </div>

            {/* Key Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                150+ Daily Departures
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                Modern Embraer & CRJ Fleet
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                Fast Regional Connections
              </div>
            </div>
          </div>

          {/* Right Column - Route Cards */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD400]" />
                Top Mesa Airlines Routes
              </h3>
              <div className="space-y-4">
                {[
                  { route: "Houston (IAH) → McAllen (MFE)", price: "$98" },
                  { route: "Phoenix (PHX) → El Paso (ELP)", price: "$109" },
                  { route: "Dallas (DFW) → Tucson (TUS)", price: "$135" },
                  { route: "PHX → Yuma (YUM)", price: "$89" },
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
                      <p className="text-2xl font-bold text-[#FFD400]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#FFD400]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#004F71] mb-8 text-center">
            Mesa Airlines — Regional Backbone of U.S. Travel
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Mesa Airlines has been a critical link in America's air network
              for over 40 years, providing cost-effective, short-haul service
              under contracts with <strong>United Airlines</strong> and{" "}
              <strong>American Airlines</strong>.
            </p>
            <p>
              Mesa operates over 150 regional jets and flies 400+ daily
              departures across key U.S. cities, especially in the Southwest,
              South, and Midwest.
            </p>

            <h3 className="text-xl font-bold text-[#004F71] mt-8">
              Mesa’s Operational Hubs
            </h3>
            <ul className="list-disc pl-6">
              <li>Phoenix Sky Harbor (PHX)</li>
              <li>Dallas-Fort Worth (DFW)</li>
              <li>Houston George Bush (IAH)</li>
              <li>Washington Dulles (IAD)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#004F71] mt-8">
              Affordable & Dependable
            </h3>
            <p>
              Mesa’s modern fleet includes Embraer E175 and CRJ900 jets,
              offering reliable service with enhanced safety and passenger
              comfort. Whether it’s a quick business trip or a regional family
              visit — Mesa delivers.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#004F71] hover:bg-[#086488] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Mesa Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

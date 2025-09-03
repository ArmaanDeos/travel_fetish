import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyPorterUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#0D1D2C] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                PREMIUM REGIONAL EXPERIENCE — MODERN FLEET
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Elevate Regional Travel with{" "}
              <span className="text-[#9EC6F3] block md:inline">
                Porter Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Porter Airlines delivers a refined economy experience with free
              Wi-Fi, complimentary snacks, and flights from U.S. cities to
              Toronto and beyond — all with no middle seats.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#9EC6F3] text-[#0D1D2C] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#9EC6F3] rounded-full mr-2" />
                U.S. Cities: Newark, Boston, Chicago, Washington DC
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#9EC6F3] rounded-full mr-2" />
                Canadian Hub: Toronto Billy Bishop (YTZ), Toronto Pearson (YYZ)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#9EC6F3] rounded-full mr-2" />
                Fleet: Embraer E195-E2 & Dash 8-Q400
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#9EC6F3]" />
                Top Porter Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Newark (EWR) → Toronto Billy Bishop (YTZ)",
                    price: "$185",
                    details: "Downtown-to-downtown • Free Wi-Fi onboard",
                  },
                  {
                    route: "Boston (BOS) → Toronto Pearson (YYZ)",
                    price: "$195",
                    details: "Modern E195-E2 jet • No middle seats",
                  },
                  {
                    route: "Chicago (MDW) → Toronto Pearson (YYZ)",
                    price: "$205",
                    details: "Full-service regional flight • Great value",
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
                      <p className="text-2xl font-bold text-[#9EC6F3]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D1D2C] mb-8 text-center">
            Porter Airlines — Premium Short-Haul Flights Redefined
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Porter Airlines brings style and comfort to regional flying,
              connecting major U.S. cities to Toronto and beyond. Known for its
              exceptional onboard service, no middle seats, and city-centric
              airport locations, Porter is the smarter way to fly between the
              U.S. and Canada.
            </p>

            <h3 className="text-xl font-bold text-[#0D1D2C] mt-8">
              Why Choose Porter?
            </h3>
            <ul className="list-disc pl-6">
              <li>Free high-speed Wi-Fi on every flight</li>
              <li>Complimentary snacks, beer & wine</li>
              <li>Comfortable seating — no middle seats guaranteed</li>
              <li>City-to-city convenience from downtown airports</li>
              <li>Modern E195-E2 jets and quiet Q400 turboprops</li>
              <li>Excellent service in both economy and PorterReserve</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0D1D2C] mt-8">
              Fleet & Amenities
            </h3>
            <p>Porter Airlines operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Embraer E195-E2</strong>: Advanced jet with 132-seat
                configuration
              </li>
              <li>
                <strong>Dash 8-Q400</strong>: Efficient regional aircraft with
                reduced noise
              </li>
              <li>USB ports, fast Wi-Fi, spacious seats on all aircraft</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0D1D2C] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>Newark (EWR) → Toronto Billy Bishop (YTZ)</li>
              <li>Boston (BOS) → Toronto Pearson (YYZ)</li>
              <li>Chicago (MDW) → Toronto Pearson (YYZ)</li>
              <li>Washington (IAD) → Toronto</li>
            </ul>

            <h3 className="text-xl font-bold text-[#0D1D2C] mt-8">
              Designed for Modern Business and Urban Travel
            </h3>
            <p>
              Whether you're commuting to Toronto for work or enjoying a quick
              weekend trip, Porter offers a superior alternative to typical
              regional carriers — with style, space, and simplicity.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#0D1D2C] hover:bg-[#08131E] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Porter Airlines Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

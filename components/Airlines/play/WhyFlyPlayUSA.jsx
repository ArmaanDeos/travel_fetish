import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyPlayUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#DA1A32] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                ICELANDIC LOW-COST — TRANSATLANTIC MADE SIMPLE
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly Smart, Save Big with{" "}
              <span className="text-[#FFB4BC] block md:inline">PLAY</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              PLAY Airlines offers affordable flights from the U.S. to Europe
              via Iceland with modern aircraft, flexible fares, and great
              service. It’s simple, stylish, and budget-friendly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#FFB4BC] text-[#DA1A32] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#FFB4BC] rounded-full mr-2" />
                U.S. Cities: Boston, New York, Washington DC, Baltimore
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFB4BC] rounded-full mr-2" />
                Hub: Reykjavík–Keflavík Airport (KEF)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFB4BC] rounded-full mr-2" />
                Fleet: Airbus A320neo & A321neo
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFB4BC]" />
                Top PLAY Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Boston (BOS) → Reykjavík (KEF) → Paris (CDG)",
                    price: "$340",
                    details: "Budget-friendly Europe via Iceland stopover",
                  },
                  {
                    route: "New York (SWF) → Reykjavík (KEF) → Berlin (BER)",
                    price: "$355",
                    details:
                      "Efficient route • Great for solo & student travel",
                  },
                  {
                    route:
                      "Washington DC (IAD) → Reykjavík (KEF) → Dublin (DUB)",
                    price: "$370",
                    details: "Low-cost leisure & backpacker-friendly fares",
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
                      <p className="text-2xl font-bold text-[#FFB4BC]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#DA1A32] mb-8 text-center">
            PLAY Airlines — Affordable Flights to Europe via Iceland
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              PLAY is a fresh, low-cost Icelandic airline offering efficient
              transatlantic connections from the U.S. to major European cities
              via Reykjavík. With new aircraft, easy booking, and a cheerful
              vibe, PLAY makes travel simple and fun.
            </p>

            <h3 className="text-xl font-bold text-[#DA1A32] mt-8">
              Why Choose PLAY?
            </h3>
            <ul className="list-disc pl-6">
              <li>Fly from U.S. cities to Europe with Iceland stopover</li>
              <li>Ultra-modern Airbus A320neo and A321neo aircraft</li>
              <li>Flexible fare options — only pay for what you need</li>
              <li>On-time flights with friendly Icelandic service</li>
              <li>Perfect for students, budget travelers, and families</li>
            </ul>

            <h3 className="text-xl font-bold text-[#DA1A32] mt-8">
              Fleet & Amenities
            </h3>
            <p>PLAY operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Airbus A320neo & A321neo</strong>: Fuel-efficient and
                climate-conscious
              </li>
              <li>Comfortable seating, buy-on-board meals and drinks</li>
              <li>Free mobile check-in and seamless boarding</li>
            </ul>

            <h3 className="text-xl font-bold text-[#DA1A32] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>Boston (BOS) → Reykjavík (KEF) → Paris (CDG)</li>
              <li>New York (SWF) → Reykjavík (KEF) → Berlin (BER)</li>
              <li>Washington DC (IAD) → Reykjavík (KEF) → Dublin (DUB)</li>
              <li>Baltimore (BWI) → Reykjavík (KEF)</li>
            </ul>

            <h3 className="text-xl font-bold text-[#DA1A32] mt-8">
              Simple, Stylish Travel for All
            </h3>
            <p>
              Whether you're planning a European adventure or flying for
              business, PLAY offers a vibrant, value-packed way to cross the
              Atlantic — with a touch of Icelandic charm.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#DA1A32] hover:bg-[#AD0F25] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call PLAY Airlines Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyEmirates() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#B10D0D] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFD700]" />
              <span className="text-sm font-semibold">
                WORLD’S BEST INFLIGHT EXPERIENCE
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Discover Luxury with{" "}
              <span className="text-[#FFD700]">Emirates</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Award-winning service from U.S. cities to Dubai and beyond —
              Emirates redefines global air travel with elegance and efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#FFD700] hover:bg-[#e6c700] text-[#B10D0D] font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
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
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2"></div>
                <span>Dubai International Hub</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2"></div>
                <span>Global A380 & 777 Fleet</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2"></div>
                <span>Fly Better with Emirates</span>
              </div>
            </div>
          </div>

          {/* Featured Routes */}
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Top Emirates Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "JFK → Dubai (DXB)",
                    price: "$799",
                    time: "Nonstop",
                  },
                  {
                    route: "LAX → Dubai (DXB)",
                    price: "$845",
                    time: "Nonstop",
                  },
                  {
                    route: "DFW → Dubai (DXB)",
                    price: "$825",
                    time: "Nonstop",
                  },
                  {
                    route: "IAD → Dubai (DXB)",
                    price: "$815",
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
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#B10D0D] mb-8 text-center">
              Emirates — Excellence in Every Journey
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Emirates connects North America to the world through Dubai with
                a vast global network, iconic A380 aircraft, and
                industry-leading inflight service.
              </p>
              <p>
                Fly from key U.S. gateways such as{" "}
                <strong>New York (JFK)</strong>,{" "}
                <strong>Los Angeles (LAX)</strong>,{" "}
                <strong>Dallas (DFW)</strong>, and{" "}
                <strong>Washington, D.C. (IAD)</strong> to Dubai and onward to
                Asia, Africa, and the Middle East.
              </p>

              <h3 className="text-xl font-bold text-[#B10D0D] mt-8">
                Experience the Emirates Standard
              </h3>
              <p>
                Enjoy spacious cabins, regional gourmet dining, multilingual
                crew, ICE entertainment system, and complimentary chauffeur
                services in select classes.
              </p>

              <ul className="list-disc pl-6">
                <li>Nonstop U.S.–Dubai service</li>
                <li>Unrivaled A380 experience</li>
                <li>Connections to over 150 cities worldwide</li>
                <li>One of the youngest long-haul fleets</li>
              </ul>

              <h3 className="text-xl font-bold text-[#B10D0D] mt-8">
                Book with Confidence
              </h3>
              <p>
                With a reputation for premium excellence and global reach,
                Emirates is the top choice for travelers seeking quality and
                comfort.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#B10D0D] mb-4 hover:bg-[#a00c0c] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Speak to an Emirates Travel Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyTurkishAirlines() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#BE1622] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#F9C846]" />
              <span className="text-sm font-semibold">
                EUROPE’S BEST AIRLINE
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly Farther with{" "}
              <span className="text-[#F9C846]">Turkish Airlines</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Connect to 300+ destinations worldwide from major U.S. cities with
              award-winning service and comfort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#F9C846] hover:bg-[#e2b732] text-[#BE1622] font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg border-2 border-white">
                Explore Route Map
              </button>
            </div>
            <div className="mt-6 flex items-center text-sm">
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#F9C846] rounded-full mr-2"></div>
                <span>Istanbul Mega Hub</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#F9C846] rounded-full mr-2"></div>
                <span>300+ Global Routes</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#F9C846] rounded-full mr-2"></div>
                <span>Best Airline in Europe</span>
              </div>
            </div>
          </div>

          {/* Routes Section */}
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#F9C846]" />
                Featured Turkish Airlines Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "JFK → Istanbul (IST)",
                    price: "$659",
                    time: "Nonstop",
                  },
                  {
                    route: "ORD → Istanbul (IST)",
                    price: "$679",
                    time: "Nonstop",
                  },
                  {
                    route: "LAX → Istanbul (IST)",
                    price: "$699",
                    time: "Nonstop",
                  },
                  {
                    route: "IAH → Istanbul (IST)",
                    price: "$685",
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
                      <p className="text-2xl font-bold text-[#F9C846]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#F9C846]">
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#BE1622] mb-8 text-center">
              Turkish Airlines — Fly Globally with Comfort and Style
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Turkish Airlines connects the world through its hub in Istanbul
                — one of the most strategically located and award-winning
                airports globally.
              </p>
              <p>
                Fly nonstop from top U.S. cities including{" "}
                <strong>New York (JFK)</strong>, <strong>Chicago (ORD)</strong>,{" "}
                <strong>Los Angeles (LAX)</strong>, and{" "}
                <strong>Houston (IAH)</strong>.
              </p>

              <h3 className="text-xl font-bold text-[#BE1622] mt-8">
                What Sets Turkish Airlines Apart?
              </h3>
              <p>
                With gourmet cuisine, in-flight Wi-Fi, and industry-leading
                legroom, Turkish Airlines offers a seamless flying experience
                that merges luxury and efficiency.
              </p>

              <ul className="list-disc pl-6">
                <li>Most countries served by any airline</li>
                <li>Turkish Do&Co onboard catering</li>
                <li>Award-winning business class lounge at IST</li>
                <li>Free Istanbul stopover programs</li>
              </ul>

              <h3 className="text-xl font-bold text-[#BE1622] mt-8">
                Book Now & Discover the World
              </h3>
              <p>
                Whether you're traveling for leisure or business, Turkish
                Airlines ensures a world-class journey from takeoff to landing.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#BE1622] mb-4 hover:bg-[#9c111b] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Speak to a Turkish Airlines Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

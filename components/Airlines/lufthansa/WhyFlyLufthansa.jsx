import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyLufthansa() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#05164D] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFCC00]" />
              <span className="text-sm font-semibold">
                GERMANY'S PREMIER GLOBAL AIRLINE
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly with{" "}
              <span className="text-[#FFCC00]">Lufthansa Airlines</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Seamless transatlantic service from the U.S. to Germany and
              beyond. Experience precision, comfort, and innovation in the
              skies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#FFCC00] hover:bg-[#e6b800] text-[#05164D] font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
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
                <div className="w-2 h-2 bg-[#FFCC00] rounded-full mr-2"></div>
                <span>Frankfurt & Munich Hubs</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#FFCC00] rounded-full mr-2"></div>
                <span>Star Alliance Member</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFCC00] rounded-full mr-2"></div>
                <span>German Engineering & Efficiency</span>
              </div>
            </div>
          </div>

          {/* Route Cards */}
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFCC00]" />
                Popular Lufthansa Airlines Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "JFK → Frankfurt (FRA)",
                    price: "$615",
                    time: "Nonstop",
                  },
                  {
                    route: "ORD → Munich (MUC)",
                    price: "$630",
                    time: "Nonstop",
                  },
                  {
                    route: "IAD → Frankfurt (FRA)",
                    price: "$595",
                    time: "Nonstop",
                  },
                  {
                    route: "LAX → Munich (MUC)",
                    price: "$655",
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
                      <p className="text-2xl font-bold text-[#FFCC00]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#FFCC00]">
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

      {/* Information Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#05164D] mb-8 text-center">
              Lufthansa Airlines — Europe’s Leader in Aviation Excellence
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Lufthansa Airlines offers reliable, efficient, and award-winning
                service from the U.S. to Germany and over 200 destinations
                worldwide.
              </p>
              <p>
                With key hubs in <strong>Frankfurt (FRA)</strong> and{" "}
                <strong>Munich (MUC)</strong>, Lufthansa Airlines connects North
                America to Europe, Asia, Africa, and the Middle East with modern
                aircraft and excellent punctuality.
              </p>

              <h3 className="text-xl font-bold text-[#05164D] mt-8">
                Why Choose Lufthansa Airlines?
              </h3>
              <p>
                Experience German precision and comfort on every flight. From
                economy to First Class, Lufthansa Airlines ensures a world-class
                experience with exceptional service and innovation.
              </p>

              <ul className="list-disc pl-6">
                <li>Direct flights from major U.S. cities</li>
                <li>World-class terminals in FRA & MUC</li>
                <li>Modern long-haul fleet (A350, 747-8, A380)</li>
                <li>Frequent flyer benefits via Miles & More</li>
              </ul>

              <h3 className="text-xl font-bold text-[#05164D] mt-8">
                Book with Confidence
              </h3>
              <p>
                Trusted by millions worldwide, Lufthansa Airlines is the gateway
                to Germany and beyond. Fly smarter. Fly with Lufthansa Airlines.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#05164D] mb-4 hover:bg-[#081e66] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Speak to a Lufthansa Airlines Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

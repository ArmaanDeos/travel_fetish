import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyRepublic() {
  return (
    <div className="bg-white">
      {/* Hero Section with Strong CTA */}
      <section className="relative bg-[#002E5D] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Side Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFD400]" />
              <span className="text-sm font-semibold break-words">
                AMERICAN, DELTA & UNITED REGIONAL PARTNER
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Regional Travel with Republic{" "}
              <span className="text-[#FFD400] block md:inline">
                Nationwide Connections
              </span>
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Republic Airways operates thousands of regional flights daily,
              connecting mid-size cities to top airline hubs across the U.S.
              through major airline partners.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-[#FFD400] hover:bg-[#e6c000] text-[#002E5D] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                Strategic U.S. Hub Airports
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                Fleet of 200+ Regional Jets
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                Top Safety Ratings
              </div>
            </div>
          </div>

          {/* Right Side Content */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD400]" />
                Popular Regional Routes
              </h3>
              <div className="space-y-4">
                {[
                  { route: "IND → ORD", price: "$119", time: "Nonstop" },
                  {
                    route: "CLT → Greenville (GSP)",
                    price: "$109",
                    time: "Nonstop",
                  },
                  {
                    route: "PHL → Richmond (RIC)",
                    price: "$129",
                    time: "Nonstop",
                  },
                  {
                    route: "LGA → Albany (ALB)",
                    price: "$99",
                    time: "Nonstop",
                  },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">{deal.time}</p>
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#002E5D] mb-8 text-center">
            Republic Airways — Regional Strength, National Reach
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              As one of the largest regional airlines in the U.S., Republic
              Airways plays a critical role in America's aviation system. It
              operates flights under the banners of{" "}
              <strong>American Eagle, Delta Connection,</strong> and{" "}
              <strong>United Express</strong>.
            </p>
            <p>
              Republic’s key hub airports include{" "}
              <strong>Indianapolis (IND)</strong>,{" "}
              <strong>Charlotte (CLT)</strong>,{" "}
              <strong>Philadelphia (PHL)</strong>,{" "}
              <strong>Washington D.C. (DCA)</strong>, and{" "}
              <strong>LaGuardia (LGA)</strong>.
            </p>

            <h3 className="text-xl font-bold text-[#002E5D] mt-8">
              Precision in Every Flight
            </h3>
            <p>
              Republic operates a modern fleet of Embraer E170 and E175 jets,
              ensuring comfortable and reliable regional air service for
              business and leisure travelers alike.
            </p>
            <ul className="list-disc pl-6">
              <li>Daily service to 100+ U.S. cities</li>
              <li>Partnership with 3 major U.S. airlines</li>
              <li>Industry-leading safety and reliability</li>
              <li>Focus on underserved regional routes</li>
            </ul>

            <h3 className="text-xl font-bold text-[#002E5D] mt-8">
              Fly Regional. Fly Republic.
            </h3>
            <p>
              Republic Airways continues to expand its reach while remaining
              true to its regional mission — linking America's communities to
              the world. Book with confidence and fly smart with Republic.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#002E5D] hover:bg-[#0a3b7a] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Republic Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

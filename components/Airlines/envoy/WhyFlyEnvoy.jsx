import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyEnvoy() {
  return (
    <div className="bg-white">
      {/* Hero Section with Strong CTA */}
      <section className="relative bg-[#1C2A48] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Side Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFD400]" />
              <span className="text-sm font-semibold break-words">
                AMERICAN AIRLINES REGIONAL PARTNER
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Reliable Regional Travel with Envoy{" "}
              <span className="text-[#FFD400] block md:inline">
                Powered by American Eagle
              </span>
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Envoy Air operates thousands of daily flights under American
              Eagle, connecting smaller cities to major hubs with efficiency,
              safety, and top-tier service.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-[#FFD400] hover:bg-[#e6c000] text-[#1C2A48] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                American Airlines Hub Connections
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                Over 1,000 Daily Departures
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2" />
                CRJ & Embraer Regional Fleet
              </div>
            </div>
          </div>

          {/* Right Side Content */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD400]" />
                Top Regional Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "DFW → Lubbock (LBB)",
                    price: "$109",
                    time: "Nonstop",
                  },
                  {
                    route: "ORD → Bloomington (BMI)",
                    price: "$105",
                    time: "Nonstop",
                  },
                  {
                    route: "MIA → Key West (EYW)",
                    price: "$139",
                    time: "Nonstop",
                  },
                  {
                    route: "DFW → Shreveport (SHV)",
                    price: "$119",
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C2A48] mb-8 text-center">
            Envoy Air — Connecting America Region by Region
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Envoy Air, a wholly owned subsidiary of American Airlines Group,
              operates regional flights under the American Eagle brand. With
              thousands of daily departures, it plays a critical role in linking
              underserved U.S. cities to American’s global network.
            </p>
            <p>
              Major operational hubs include{" "}
              <strong>Dallas-Fort Worth (DFW)</strong>,{" "}
              <strong>Chicago O'Hare (ORD)</strong>, and{" "}
              <strong>Miami International (MIA)</strong>.
            </p>

            <h3 className="text-xl font-bold text-[#1C2A48] mt-8">
              Modern Fleet & Strong Partnerships
            </h3>
            <p>
              Envoy operates a fleet of Embraer 170/175 and CRJ700 aircraft,
              offering spacious seating and smooth, fuel-efficient rides. As
              part of the American Airlines network, every flight ensures
              seamless check-ins, loyalty benefits, and timely service.
            </p>

            <ul className="list-disc pl-6">
              <li>1,000+ daily flights to 150+ destinations</li>
              <li>Exclusive service to regional cities under American Eagle</li>
              <li>Modern fleet of regional jets</li>
              <li>24/7 customer assistance via Travelfetish</li>
            </ul>

            <h3 className="text-xl font-bold text-[#1C2A48] mt-8">
              Trusted for Regional Travel
            </h3>
            <p>
              Whether you're traveling for business or reuniting with family,
              Envoy Air ensures a smooth and dependable experience. Its
              consistent on-time performance and wide network make it one of the
              most reliable regional airlines in the U.S.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#1C2A48] hover:bg-[#233656] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Envoy Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

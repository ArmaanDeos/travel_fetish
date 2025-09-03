import {
  Phone,
  Plane,
  ShieldCheck,
  MapPin,
  Wifi,
  Gift,
  Clock,
  Luggage,
  ChevronRight,
} from "lucide-react";

export default function WhyFlySkyWest() {
  return (
    <div className="bg-white">
      {/* Hero Section with Strong CTA */}
      <section className="relative bg-[#0B2341] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFD400]" />
              <span className="text-sm font-semibold">
                REGIONAL CONNECTIVITY EXPERTS
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly Smart with SkyWest{" "}
              <span className="text-[#FFD400]">Daily Regional Flights</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Connecting small communities to major U.S. cities — your trusted
              regional airline partner for Delta, United, American & Alaska.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#FFD400] hover:bg-[#e6c000] text-[#0B2341] font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg flex items-center justify-center border-2 border-white">
                View Route Map
              </button>
            </div>
            <div className="mt-6 flex items-center text-sm">
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2"></div>
                <span>Over 250 Destinations</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2"></div>
                <span>Operates for Major Airlines</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2"></div>
                <span>Top On-Time Record</span>
              </div>
            </div>
          </div>

          {/* Right Side with Featured Routes */}
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD400]" />
                Top Regional Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "DEN → Aspen (ASE)",
                    price: "$159",
                    time: "Nonstop",
                  },
                  {
                    route: "LAX → Fresno (FAT)",
                    price: "$99",
                    time: "Nonstop",
                  },
                  {
                    route: "ORD → Cedar Rapids (CID)",
                    price: "$129",
                    time: "Nonstop",
                  },
                  {
                    route: "SLC → Bozeman (BZN)",
                    price: "$145",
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

      {/* Information Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B2341] mb-8 text-center">
              SkyWest Airlines — Powering Regional Air Travel
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                SkyWest Airlines is a leading regional carrier, operating more
                than 2,000 daily flights in partnership with{" "}
                <strong>United, Delta, American, and Alaska Airlines</strong>.
              </p>
              <p>
                With strategic hubs in cities like{" "}
                <strong>Salt Lake City (SLC)</strong>,{" "}
                <strong>Denver (DEN)</strong>, <strong>Chicago (ORD)</strong>,{" "}
                <strong>Los Angeles (LAX)</strong>, and{" "}
                <strong>Dallas-Fort Worth (DFW)</strong>, SkyWest connects small
                and mid-sized cities to the global airline network.
              </p>

              <h3 className="text-xl font-bold text-[#0B2341] mt-8">
                Our Strength: Community & Connectivity
              </h3>
              <p>
                Whether you're heading to a business meeting, planning a family
                visit, or starting a global journey, SkyWest ensures smooth,
                safe, and timely regional flights. Our role is essential in
                linking underserved communities to major hubs.
              </p>

              <ul className="list-disc pl-6">
                <li>Over 250 destinations served</li>
                <li>Partnership with 4 major U.S. carriers</li>
                <li>Modern Embraer & CRJ fleet</li>
                <li>Top-rated on-time performance</li>
              </ul>

              <h3 className="text-xl font-bold text-[#0B2341] mt-8">
                Fly With Confidence
              </h3>
              <p>
                Backed by decades of experience and a commitment to safety and
                reliability, SkyWest continues to be the backbone of regional
                air connectivity in North America.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#0B2341] mb-4 hover:bg-[#102e4f] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Speak to a Flight Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

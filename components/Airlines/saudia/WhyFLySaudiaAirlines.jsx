import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlySaudia() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#006C35] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#D4AF37]" />
              <span className="text-sm font-semibold break-words">
                FLAG CARRIER OF SAUDI ARABIA – SERVING USA TO MIDDLE EAST &
                BEYOND
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Discover Seamless Travel to the Middle East with{" "}
              <span className="text-[#D4AF37] block md:inline">
                Saudia Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Fly from major U.S. cities to Saudi Arabia, India, Pakistan, and
              Southeast Asia with exceptional service and comfort on Saudia –
              the national airline of the Kingdom of Saudi Arabia.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#c29c2f] text-[#006C35] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2" />
                Free Meals & Islamic Content Onboard
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2" />
                Generous Baggage Allowance
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2" />
                Hub Airports: JED, RUH, DMM
              </div>
            </div>
          </div>

          {/* Right: Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#D4AF37]" />
                Popular Saudia Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  { route: "New York (JFK) → Jeddah (JED)", price: "$699" },
                  {
                    route: "Washington D.C. (IAD) → Riyadh (RUH)",
                    price: "$759",
                  },
                  { route: "Los Angeles (LAX) → Lahore (LHE)", price: "$835" },
                  { route: "Chicago (ORD) → Delhi (DEL)", price: "$799" },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">
                        1-Stop via JED or RUH
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#D4AF37]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#D4AF37]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#006C35] mb-8 text-center">
            Saudia Airlines — Your Gateway to the Middle East & Beyond
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Founded in 1945, Saudia is the national airline of Saudi Arabia
              and one of the most trusted carriers in the Gulf region. Known for
              exceptional hospitality, cultural values, and global reach, Saudia
              operates over 90 international destinations.
            </p>
            <p>
              U.S. travelers benefit from convenient connections through
              Saudia's key hubs:
              <strong> Jeddah (JED), Riyadh (RUH), and Dammam (DMM)</strong>,
              providing smooth transfers to the Middle East, India, Pakistan,
              Indonesia, and more.
            </p>

            <h3 className="text-xl font-bold text-[#006C35] mt-8">
              Why Fly with Saudia?
            </h3>
            <ul className="list-disc pl-6">
              <li>
                Generous baggage allowance (2+ checked bags allowed on many
                routes)
              </li>
              <li>Halal meals, prayer areas, and Quran audio onboard</li>
              <li>Competitive pricing for USA–Middle East & Asia travel</li>
              <li>
                Modern fleet including Boeing 787 Dreamliner & Airbus A330
              </li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#006C35] hover:bg-[#0d7a3f] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Saudia Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

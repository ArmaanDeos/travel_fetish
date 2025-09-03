import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyRoyalAirMarocUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#C8102E] text-white overflow-hidden">
        {/* Royal Air Maroc Red */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                CONNECTING AMERICAS TO AFRICA & BEYOND — SKYTEAM MEMBER
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly in Royal Comfort with{" "}
              <span className="text-[#FFD700] block md:inline">
                Royal Air Maroc
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Discover seamless transatlantic travel with Royal Air Maroc —
              Morocco’s flag carrier offering nonstop flights from the U.S. to
              Africa, Europe, and the Middle East via Casablanca.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFD700] text-[#C8102E] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                View Routes
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                U.S. Gateways: JFK, IAD, MIA, BOS
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Free stopovers in Casablanca
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                SkyTeam Alliance – Earn & redeem miles
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Top Royal Air Maroc Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Casablanca (CMN)",
                    price: "$569",
                    details: "Nonstop • Daily flights • Dreamliner service",
                  },
                  {
                    route: "Washington D.C. (IAD) → Marrakech (RAK)",
                    price: "$649",
                    details: "1-stop via Casablanca • Luxury onboard meals",
                  },
                  {
                    route: "Miami (MIA) → Casablanca (CMN)",
                    price: "$589",
                    details: "Great for North Africa connections • 2x weekly",
                  },
                  {
                    route: "Boston (BOS) → Accra (ACC)",
                    price: "$729",
                    details: "1-stop via Casablanca • Africa’s business hub",
                  },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">{deal.details}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#FFD700]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#C8102E] mb-8 text-center">
            Royal Air Maroc — Explore Africa in Style
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Royal Air Maroc (RAM) is Morocco's national carrier and a proud
              member of the SkyTeam Alliance. With its central hub in{" "}
              <strong>Casablanca Mohammed V International Airport (CMN)</strong>
              , RAM connects North America to over 90 destinations globally —
              with a focus on Africa, Europe, and the Middle East.
            </p>
            <p>
              Travelers enjoy direct access to cities like Marrakech, Lagos,
              Accra, Cairo, and more with seamless service, modern Boeing
              Dreamliner aircraft, and award-winning Moroccan hospitality.
            </p>

            <h3 className="text-xl font-bold text-[#C8102E] mt-8">
              Why Fly with Royal Air Maroc?
            </h3>
            <ul className="list-disc pl-6">
              <li>Direct flights to Morocco from 4 major U.S. cities</li>
              <li>Free stopovers in Casablanca for extended exploration</li>
              <li>
                Modern wide-body aircraft (Boeing 787 Dreamliner, B737 MAX)
              </li>
              <li>Full-service onboard with halal meals and free bags</li>
              <li>SkyTeam Alliance member — global loyalty & perks</li>
              <li>
                Unrivaled African network covering West, North, and Central
                Africa
              </li>
              <li>24/7 customer service & English/French/Arabic support</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#C8102E] hover:bg-[#a1001d] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Royal Air Maroc Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyEthiopianAirlines() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#00843D] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FCDD09]" />
              <span className="text-sm font-semibold break-words">
                AFRICA'S MOST AWARDED AIRLINE – CONNECTING USA TO AFRICA &
                BEYOND
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Experience Africa's Premier Airline{" "}
              <span className="text-[#FCDD09] block md:inline">
                Ethiopian Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Fly from major U.S. cities to Africa, the Middle East, and Asia
              with exceptional service and modern fleet on Ethiopian Airlines -
              Africa's fastest growing and most profitable airline.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-[#FCDD09] hover:bg-[#e6c707] text-[#00843D] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#FCDD09] rounded-full mr-2" />
                Africa's Largest Network with 130+ Destinations
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FCDD09] rounded-full mr-2" />
                Modern Fleet Including Boeing 787 Dreamliners
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FCDD09] rounded-full mr-2" />
                Hub Airport: Addis Ababa (ADD) - Africa's Newest Airport
              </div>
            </div>
          </div>

          {/* Right: Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FCDD09]" />
                Popular Ethiopian Airlines Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Washington (IAD) → Addis Ababa (ADD)",
                    price: "$899",
                    details: "Direct flight - 13hrs",
                  },
                  {
                    route: "New York (JFK) → Nairobi (NBO)",
                    price: "$849",
                    details: "1-Stop via ADD",
                  },
                  {
                    route: "Chicago (ORD) → Lagos (LOS)",
                    price: "$879",
                    details: "1-Stop via ADD",
                  },
                  {
                    route: "Los Angeles (LAX) → Johannesburg (JNB)",
                    price: "$929",
                    details: "1-Stop via ADD",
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
                      <p className="text-2xl font-bold text-[#FCDD09]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#FCDD09]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#00843D] mb-8 text-center">
            Ethiopian Airlines — Africa's Leading Airline
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Founded in 1945, Ethiopian Airlines is Africa's largest and most
              profitable airline, operating the youngest and most modern fleet
              on the continent. As a Star Alliance member, Ethiopian offers
              seamless connections to 130+ international destinations across 5
              continents.
            </p>
            <p>
              U.S. travelers enjoy direct flights from Washington D.C. (IAD) to
              Addis Ababa (ADD), with easy connections through Africa's most
              modern hub at{" "}
              <strong>Addis Ababa Bole International Airport</strong>. Ethiopian
              serves more African destinations than any other carrier.
            </p>

            <h3 className="text-xl font-bold text-[#00843D] mt-8">
              Why Fly with Ethiopian Airlines?
            </h3>
            <ul className="list-disc pl-6">
              <li>
                Africa's most extensive route network with daily flights to key
                destinations
              </li>
              <li>
                Young fleet averaging just 5 years (Boeing 787 Dreamliners,
                Airbus A350s)
              </li>
              <li>
                Generous baggage allowance (2 checked bags on most international
                routes)
              </li>
              <li>
                Multiple daily flights between major African business hubs
              </li>
              <li>Skytrax 4-Star rated airline with award-winning service</li>
              <li>
                Ethiopian ShebaMiles frequent flyer program with Star Alliance
                benefits
              </li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#00843D] hover:bg-[#0a9a4a] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Ethiopian Airlines Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

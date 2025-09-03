import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyEgyptAirUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#002F6C] text-white overflow-hidden">
        {/* EgyptAir dark blue theme */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                NONSTOP SERVICE FROM USA TO EGYPT — STAR ALLIANCE MEMBER
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Explore the World with{" "}
              <span className="text-[#FFD700] block md:inline">EgyptAir</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Fly with EgyptAir from U.S. cities to Cairo and beyond. Connect to
              Africa, the Middle East, and Asia with comfort, reliability, and
              premium service.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFD700] text-[#002F6C] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                Browse Flights
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                U.S. Routes: JFK, IAD, EWR, ORD
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Hub: Cairo International Airport (CAI)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Member of Star Alliance
              </div>
            </div>
          </div>

          {/* Right: Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Top EgyptAir Routes from the USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Cairo (CAI)",
                    price: "$599",
                    details:
                      "Nonstop • Daily flights • Boeing 787 Dreamliner service",
                  },
                  {
                    route: "Washington D.C. (IAD) → Cairo (CAI)",
                    price: "$649",
                    details:
                      "Direct flight • Ideal for connecting to Africa & Middle East",
                  },
                  {
                    route: "Chicago (ORD) → Cairo (CAI)",
                    price: "$699",
                    details: "Star Alliance route • 1 free checked bag",
                  },
                  {
                    route: "New York (JFK) → Dubai (DXB)",
                    price: "$749",
                    details:
                      "1-stop via Cairo • Convenient schedule • Full service",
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#002F6C] mb-8 text-center">
            EgyptAir — The Flag Carrier of Egypt Since 1932
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              EgyptAir is one of the oldest and most reliable airlines in the
              Middle East and Africa. Operating from its main hub at{" "}
              <strong>Cairo International Airport (CAI)</strong>, it connects
              U.S. travelers to over 80 destinations worldwide.
            </p>
            <p>
              With a modern fleet including Boeing 787 Dreamliners and Airbus
              A320neo aircraft, EgyptAir ensures a smooth, full-service
              experience. As a proud member of <strong>Star Alliance</strong>,
              EgyptAir offers global reach, loyalty benefits, and seamless
              connections with top airlines.
            </p>

            <h3 className="text-xl font-bold text-[#002F6C] mt-8">
              Why Fly EgyptAir from the USA?
            </h3>
            <ul className="list-disc pl-6">
              <li>Nonstop flights from JFK, IAD, ORD, and EWR to Cairo</li>
              <li>Free meals, baggage, and onboard entertainment</li>
              <li>Excellent Middle East & Africa connectivity</li>
              <li>Star Alliance perks and mileage rewards</li>
              <li>One of Africa's most awarded legacy airlines</li>
              <li>
                Easy 1-stop travel to destinations like Dubai, Jeddah, Nairobi
              </li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#002F6C] hover:bg-[#001f4a] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call EgyptAir Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

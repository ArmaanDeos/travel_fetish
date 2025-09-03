import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyAzoresUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#007E8F] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                GATEWAY TO THE AZORES — ATLANTIC CONNECTIONS
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Discover the Mid-Atlantic with{" "}
              <span className="text-[#A9E6E6] block md:inline">
                Azores Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Azores Airlines offers transatlantic flights from the U.S. to
              Portugal, the Azores, and beyond — with warm service and scenic
              stopovers in the Atlantic archipelago.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#A9E6E6] text-[#007E8F] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg border-2 border-white transition-colors">
                View All Routes
              </button>
            </div>

            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#A9E6E6] rounded-full mr-2" />
                U.S. Cities: Boston (BOS), New York (JFK), Oakland (OAK)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#A9E6E6] rounded-full mr-2" />
                Hub: Ponta Delgada (PDL), Azores
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#A9E6E6] rounded-full mr-2" />
                Fleet: Airbus A321neo & A320
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#A9E6E6]" />
                Top Azores Airlines Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Boston (BOS) → Ponta Delgada (PDL)",
                    price: "$495",
                    details: "Nonstop to the Azores • Short Atlantic hop",
                  },
                  {
                    route: "New York (JFK) → Terceira (TER)",
                    price: "$525",
                    details: "Great for island getaways • Seasonal route",
                  },
                  {
                    route: "Oakland (OAK) → Ponta Delgada (PDL)",
                    price: "$565",
                    details:
                      "West Coast to Portugal • Scenic mid-Atlantic link",
                  },
                ].map((deal, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="font-medium">{deal.route}</p>
                      <p className="text-sm text-white/80">{deal.details}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#A9E6E6]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#007E8F] mb-8 text-center">
            Azores Airlines — Your Direct Path to Portugal & the Atlantic
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Azores Airlines (SATA) connects the U.S. to Portugal and Europe
              through the stunning Azores islands. With a growing transatlantic
              network, the airline offers travelers scenic routes, relaxed
              connections, and excellent service for both leisure and business
              journeys.
            </p>

            <h3 className="text-xl font-bold text-[#007E8F] mt-8">
              Why Choose Azores Airlines?
            </h3>
            <ul className="list-disc pl-6">
              <li>
                Direct U.S.–Azores routes with onward service to Lisbon and
                Porto
              </li>
              <li>Stopover program — explore the Azores en route</li>
              <li>Authentic Portuguese hospitality onboard</li>
              <li>Modern fleet with fuel-efficient Airbus aircraft</li>
              <li>Affordable fares to Portugal and beyond</li>
            </ul>

            <h3 className="text-xl font-bold text-[#007E8F] mt-8">
              Fleet & Amenities
            </h3>
            <p>Azores Airlines operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Airbus A321neo & A320</strong>: Short- and long-haul
                efficiency
              </li>
              <li>
                Complimentary in-flight meals on most transatlantic routes
              </li>
              <li>Checked baggage options and comfortable seat pitch</li>
            </ul>

            <h3 className="text-xl font-bold text-[#007E8F] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>Boston (BOS) → Ponta Delgada (PDL)</li>
              <li>New York (JFK) → Terceira (TER)</li>
              <li>Oakland (OAK) → Ponta Delgada (PDL)</li>
              <li>
                Connections to Lisbon (LIS), Porto (OPO), and Madeira (FNC)
              </li>
            </ul>

            <h3 className="text-xl font-bold text-[#007E8F] mt-8">
              Ideal for Adventure and Culture Seekers
            </h3>
            <p>
              Whether you're hiking volcanic trails in São Miguel or exploring
              Lisbon’s history, Azores Airlines lets you experience Portugal’s
              best — with a beautiful stop in the Atlantic.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#007E8F] hover:bg-[#005F6E] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Azores Airlines Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

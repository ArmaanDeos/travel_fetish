import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyJSXAirlinesUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#1F2E56] text-white overflow-hidden">
        {/* JSX Airlines navy tone */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold break-words">
                LUXURY SEMI-PRIVATE JET EXPERIENCE – NO LINES, NO CROWDS
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Elevate Your Travel with{" "}
              <span className="text-[#FFD700] block md:inline">
                JSX Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Experience seamless flying with JSX – the hop-on jet service that
              redefines air travel. No TSA lines, no terminals, just effortless
              boarding and luxurious comfort on every route.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFD700] text-[#1F2E56] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                View JSX Routes
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                No TSA • Arrive 20 minutes before departure
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Private terminals and comfortable lounge access
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD700] rounded-full mr-2" />
                Free checked bags, drinks & power outlets on board
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD700]" />
                Top JSX Routes in the USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Dallas (DAL) → Houston (HOU)",
                    price: "$179",
                    details: "45-min flight • Business essential route",
                  },
                  {
                    route: "Las Vegas (LAS) → Burbank (BUR)",
                    price: "$195",
                    details: "Private terminal access • Free drinks onboard",
                  },
                  {
                    route: "San Diego (SAN) → Oakland (OAK)",
                    price: "$209",
                    details: "No TSA hassle • Fast coastal connection",
                  },
                  {
                    route: "Phoenix (PHX) → Orange County (SNA)",
                    price: "$169",
                    details: "Luxury short hop • Free checked bags",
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F2E56] mb-8 text-center">
            JSX Airlines — Hop On. Jet Off.
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              JSX is a game-changing airline offering luxurious and efficient
              regional flights between major U.S. cities using private jet
              terminals. With a focus on convenience, JSX eliminates the stress
              of commercial air travel.
            </p>
            <p>
              Every JSX flight includes{" "}
              <strong>
                checked bags, snacks, beverages, and ample legroom
              </strong>{" "}
              — all with the ease of 20-minute check-ins and no TSA lines.
            </p>

            <h3 className="text-xl font-bold text-[#1F2E56] mt-8">
              Why Choose JSX Airlines?
            </h3>
            <ul className="list-disc pl-6">
              <li>Private terminals — skip TSA and crowds</li>
              <li>Semi-private jet experience with 1x1 seating</li>
              <li>Complimentary checked bags and drinks</li>
              <li>Ideal for business, leisure, and luxury travelers</li>
              <li>Fast boarding and deplaning at executive lounges</li>
              <li>Multiple U.S. hubs including Dallas, Las Vegas, Burbank</li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#1F2E56] hover:bg-[#151e3f] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call JSX Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

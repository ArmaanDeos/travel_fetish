import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyTAPPortugal() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#FF0000] text-white overflow-hidden">
        {" "}
        {/* TAP's signature red */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-black" />{" "}
              {/* TAP's green */}
              <span className="text-sm font-semibold break-words">
                EUROPE'S BEST AIRLINE TO PORTUGAL – FREE LISBON STOPOVERS
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Discover Europe with{" "}
              <span className="text-black block md:inline">
                {" "}
                {/* TAP's green */}
                TAP Portugal
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Fly from major U.S. cities to Lisbon and beyond with Portugal's
              national airline. Enjoy award-winning service, free stopovers, and
              the best connections across Europe.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-black hover:bg-[#005522] text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-black rounded-full mr-2" />
                Free Stopover Program in Lisbon (up to 5 nights)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-black rounded-full mr-2" />
                Modern Airbus A330neo and A321LR fleet
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-black rounded-full mr-2" />
                Hub Airport: Lisbon (LIS) - Gateway to Europe
              </div>
            </div>
          </div>

          {/* Right: Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-black" />
                Popular TAP Portugal Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "New York (JFK) → Lisbon (LIS)",
                    price: "$499",
                    details: "Nonstop • Free stopover option • Daily flights",
                  },
                  {
                    route: "Miami (MIA) → Porto (OPO)",
                    price: "$549",
                    details: "Seasonal direct • Wine country gateway",
                  },
                  {
                    route: "Boston (BOS) → Lisbon (LIS)",
                    price: "$479",
                    details: "Year-round service • Airbus A330neo",
                  },
                  {
                    route: "Chicago (ORD) → Barcelona (BCN)",
                    price: "$529",
                    details: "1-stop via LIS • Explore two countries",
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
                      <p className="text-2xl font-bold text-black">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-black">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#FF0000] mb-8 text-center">
            TAP Portugal — Your Gateway to Europe
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              As Portugal's national airline since 1945, TAP Portugal offers the
              most flights between North America and Portugal. With its hub at
              Lisbon Airport (LIS), TAP provides convenient connections to over
              90 destinations across Europe, Africa, and South America.
            </p>
            <p>
              The airline's unique <strong>free stopover program</strong> allows
              travelers to visit Lisbon for up to 5 nights at no additional
              airfare cost when flying between the U.S. and other European
              destinations.
            </p>

            <h3 className="text-xl font-bold text-[#FF0000] mt-8">
              Why Fly with TAP Portugal?
            </h3>
            <ul className="list-disc pl-6">
              <li>
                Exclusive free stopover program in Lisbon (extend your layover)
              </li>
              <li>
                Most nonstop flights from the U.S. to Portugal (8 gateway
                cities)
              </li>
              <li>
                Modern fuel-efficient fleet (Airbus A330neo and A321LR aircraft)
              </li>
              <li>Award-winning Portuguese hospitality and cuisine onboard</li>
              <li>
                Competitive pricing with included checked baggage (1x23kg)
              </li>
              <li>
                TAP Miles&Go frequent flyer program with Star Alliance benefits
              </li>
              <li>
                Best connections to Brazil and Portuguese-speaking destinations
              </li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#FF0000] hover:bg-[#cc0000] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call TAP Portugal Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

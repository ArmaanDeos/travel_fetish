import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyLaCompagnieUSA() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#002E5D] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                ALL-BUSINESS CLASS — BOUTIQUE AIRLINE EXPERIENCE
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Luxury Reimagined with{" "}
              <span className="text-[#9CD0FF] block md:inline">
                La Compagnie
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              La Compagnie offers 100% business class flights from NYC to Europe
              with lounge access, lie-flat seats, and gourmet meals — all at
              unbeatable prices.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-white hover:bg-[#9CD0FF] text-[#002E5D] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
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
                <div className="w-2 h-2 bg-[#9CD0FF] rounded-full mr-2" />
                U.S. Hub: Newark Liberty (EWR)
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#9CD0FF] rounded-full mr-2" />
                Destinations: Paris, Milan, Nice
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#9CD0FF] rounded-full mr-2" />
                All-Business Class Airbus A321neo
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#9CD0FF]" />
                Top La Compagnie Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Newark (EWR) → Paris Orly (ORY)",
                    price: "$1990",
                    details: "All-business • Lie-flat seats • Lounge access",
                  },
                  {
                    route: "Newark (EWR) → Milan (MXP)",
                    price: "$2150",
                    details: "Boutique service • 100% business class",
                  },
                  {
                    route: "Newark (EWR) → Nice (NCE)",
                    price: "$2250",
                    details: "Seasonal route • Summer luxury travel",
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
                      <p className="text-2xl font-bold text-[#9CD0FF]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#002E5D] mb-8 text-center">
            La Compagnie — Luxury All-Business Class Experience
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              La Compagnie is a boutique French airline offering 100% business
              class flights from Newark (EWR) to Paris, Milan, and Nice. It’s
              tailored for travelers seeking luxury, privacy, and premium
              service at competitive fares.
            </p>

            <h3 className="text-xl font-bold text-[#002E5D] mt-8">
              Why Choose La Compagnie?
            </h3>
            <ul className="list-disc pl-6">
              <li>All-business class Airbus A321neo aircraft</li>
              <li>Lie-flat seats, lounge access, and onboard Wi-Fi</li>
              <li>Gourmet French meals and champagne service</li>
              <li>Peaceful 76-seat cabin — no economy section</li>
              <li>Environmentally efficient and quieter aircraft</li>
              <li>Dedicated service staff and smooth boarding</li>
            </ul>

            <h3 className="text-xl font-bold text-[#002E5D] mt-8">
              Fleet & Amenities
            </h3>
            <p>La Compagnie operates:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Airbus A321neo</strong>: Only 76 fully-reclining seats
              </li>
              <li>In-seat entertainment, noise-canceling headphones</li>
              <li>Fast, unlimited Wi-Fi for all passengers</li>
            </ul>

            <h3 className="text-xl font-bold text-[#002E5D] mt-8">
              Route Network
            </h3>
            <ul className="list-disc pl-6">
              <li>Newark (EWR) → Paris Orly (ORY)</li>
              <li>Newark (EWR) → Milan Malpensa (MXP)</li>
              <li>Newark (EWR) → Nice (NCE) — seasonal</li>
            </ul>

            <h3 className="text-xl font-bold text-[#002E5D] mt-8">
              Perfect for Business & Leisure
            </h3>
            <p>
              Whether you’re attending meetings in Milan or enjoying a romantic
              escape in Paris, La Compagnie ensures a seamless, luxurious flying
              experience.
            </p>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#002E5D] hover:bg-[#00193A] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call La Compagnie Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

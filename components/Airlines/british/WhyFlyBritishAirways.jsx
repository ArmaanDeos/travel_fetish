import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyBritishAirways() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#075AAA] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#EF3340]" />
              <span className="text-sm font-semibold">
                FLAGSHIP CARRIER OF THE UK
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly with <span className="text-[#EF3340]">British Airways</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Premium service from London Heathrow and Gatwick to global
              destinations across Europe, North America, and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#EF3340] hover:bg-[#d42a33] text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg border-2 border-white">
                View Route Map
              </button>
            </div>
            <div className="mt-6 flex items-center text-sm">
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#EF3340] rounded-full mr-2"></div>
                <span>London Heathrow Hub</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#EF3340] rounded-full mr-2"></div>
                <span>Global Premium Network</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#EF3340] rounded-full mr-2"></div>
                <span>OneWorld Alliance Member</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#EF3340]" />
                Popular British Airways Routes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "JFK → London Heathrow (LHR)",
                    price: "$645",
                    time: "Nonstop",
                  },
                  {
                    route: "LAX → London Heathrow (LHR)",
                    price: "$699",
                    time: "Nonstop",
                  },
                  {
                    route: "ORD → London Heathrow (LHR)",
                    price: "$675",
                    time: "Nonstop",
                  },
                  {
                    route: "BOS → London Heathrow (LHR)",
                    price: "$615",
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
                      <p className="text-2xl font-bold text-[#EF3340]">
                        {deal.price}
                      </p>
                      <button className="text-xs underline hover:text-[#EF3340]">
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

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#075AAA] mb-8 text-center">
              British Airways — The UK’s Premier Global Airline
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                British Airways connects the United States to the United Kingdom
                and beyond with award-winning service and extensive
                transatlantic frequencies.
              </p>
              <p>
                Operating from major U.S. cities such as New York, Los Angeles,
                Chicago, and Boston, BA offers nonstop access to London Heathrow
                and connections across Europe, Asia, and Africa.
              </p>

              <h3 className="text-xl font-bold text-[#075AAA] mt-8">
                Signature British Service & Style
              </h3>
              <p>
                Enjoy refined service, modern aircraft, and seamless travel with
                exclusive airport lounges, Club World cabins, and Avios loyalty
                rewards.
              </p>

              <ul className="list-disc pl-6">
                <li>Direct flights to London from over 20 U.S. cities</li>
                <li>OneWorld Alliance Member</li>
                <li>Premium Economy & Club World Business cabins</li>
                <li>High punctuality and comfort</li>
              </ul>

              <h3 className="text-xl font-bold text-[#075AAA] mt-8">
                Book with Confidence
              </h3>
              <p>
                With decades of transatlantic excellence and unmatched British
                hospitality, British Airways is your trusted choice to the UK
                and Europe.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#075AAA] mb-4 hover:bg-[#064689] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Speak to a British Airways Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

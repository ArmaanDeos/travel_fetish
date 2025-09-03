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

export default function WhyFlyIcelandair() {
  return (
    <div className="bg-white">
      {/* Hero Section with Strong CTA */}
      <section className="relative bg-[#00205B] text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-[#FFD400]" />
              <span className="text-sm font-semibold">
                OFFICIAL ICELANDAIR PARTNER
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Fly to Europe via Iceland{" "}
              <span className="text-[#FFD400]">Save up to 40%</span>
            </h1>
            <p className="text-xl mb-8 max-w-lg">
              Book today and enjoy a <strong>free stopover</strong> in Iceland
              with our best price guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#FFD400] hover:bg-[#E6C000] text-[#00205B] font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg flex items-center justify-center border-2 border-white">
                Get Flight Deals
              </button>
            </div>
            <div className="mt-6 flex items-center text-sm">
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2"></div>
                <span>Free Stopovers</span>
              </div>
              <div className="flex items-center mr-4">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2"></div>
                <span>No Booking Fees</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFD400] rounded-full mr-2"></div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFD400]" />
                Today's Top Deals
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "BOS → LHR via KEF",
                    price: "$289",
                    time: "Nonstop",
                  },
                  { route: "JFK → AMS via KEF", price: "$349", time: "1 stop" },
                  { route: "ORD → CDG via KEF", price: "$379", time: "1 stop" },
                  {
                    route: "SEA → FRA via KEF",
                    price: "$399",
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

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-8 text-center">
              Discover Europe with Icelandair — Official Booking Partner
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Icelandair offers competitive international fares from the U.S.
                to top cities across Europe — with the exclusive option to
                include a <strong>free stopover in Iceland</strong> for up to 7
                days at no extra airfare.
              </p>
              <p>
                Daily flights operate from key U.S. hubs including{" "}
                <strong>Boston (BOS)</strong>, <strong>New York (JFK)</strong>,{" "}
                <strong>Seattle (SEA)</strong>, <strong>Denver (DEN)</strong>,
                and <strong>Chicago O’Hare (ORD)</strong>, connecting travelers
                to more than 20 destinations across Europe via{" "}
                <strong>Keflavík International Airport (KEF)</strong>.
              </p>

              <h3 className="text-xl font-bold text-[#00205B] mt-8">
                Free Stopover in Iceland
              </h3>
              <p>
                Take advantage of Icelandair’s popular{" "}
                <strong>Stopover Program</strong>, allowing travelers to explore
                Iceland’s natural beauty for up to 7 days while en route to
                Europe — without additional airfare. Discover waterfalls,
                geothermal spas, black sand beaches, and more during your
                journey.
              </p>

              <h3 className="text-xl font-bold text-[#00205B] mt-8">
                Modern Fleet. Premium Comfort.
              </h3>
              <p>
                Every Icelandair aircraft is designed for a comfortable and
                seamless travel experience, featuring:
              </p>
              <ul className="list-disc pl-6">
                <li>Modern Boeing 737 MAX aircraft with spacious cabins</li>
                <li>Free seat selection and hand luggage included</li>
                <li>
                  Fast, easy transfers through Keflavík International Airport
                </li>
                <li>
                  Earn rewards with <strong>Saga Points</strong> via
                  Icelandair’s loyalty program
                </li>
              </ul>

              <h3 className="text-xl font-bold text-[#00205B] mt-8">
                Book Your Icelandair Flight Today
              </h3>
              <p>
                Speak with our experienced Icelandair travel specialists to
                access the best available fares, flight schedules, and stopover
                options. Whether you're planning a short city break or an
                extended European tour with a taste of Iceland, our team is here
                to help.
              </p>

              <div className="mt-6 text-center">
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-[#06196b] mb-4 hover:bg-[#06196b] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all"
                >
                  Call Now & Book Your Flight
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

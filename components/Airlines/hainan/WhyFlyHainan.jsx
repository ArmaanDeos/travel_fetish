import { Phone, Plane, ShieldCheck } from "lucide-react";

export default function WhyFlyHainanAirlinesUSA() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#003580] text-white overflow-hidden">
        {/* Hainan Airlines Blue */}
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-10">
            <div className="flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full w-max mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">
                CHINA'S 5-STAR AIRLINE — SKYTRAX AWARD WINNER
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Premium Travel to Asia with{" "}
              <span className="text-[#FFB81C] block md:inline">
                Hainan Airlines
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-lg text-white/90">
              Experience award-winning service with Hainan Airlines — China's
              leading 5-star carrier offering flights from the U.S. to Beijing,
              Shanghai, and beyond.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full">
              <a
                href="tel:+1-866-750-4501"
                className="w-full sm:w-auto bg-white hover:bg-[#FFB81C] text-[#003580] font-bold py-4 px-6 rounded-lg flex items-center justify-center transition-colors shadow-md"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +1-866-750-4501
              </a>
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center border-2 border-white transition-colors">
                View All Routes
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap text-sm text-white gap-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFB81C] rounded-full mr-2" />
                U.S. Gateways: BOS, JFK, LAX, SFO, ORD, LAS
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFB81C] rounded-full mr-2" />
                Nonstop to Beijing & Shanghai
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#FFB81C] rounded-full mr-2" />
                Skytrax 5-Star rated airline
              </div>
            </div>
          </div>

          {/* Right: Popular Routes */}
          <div className="w-full md:w-1/2">
            <div className="bg-white/10 backdrop-blur p-6 rounded-xl border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Plane className="w-6 h-6 mr-2 text-[#FFB81C]" />
                Top Hainan Airlines Routes from USA
              </h3>
              <div className="space-y-4">
                {[
                  {
                    route: "Boston (BOS) → Beijing (PEK)",
                    price: "$699",
                    details: "Nonstop • Boeing 787 Dreamliner",
                  },
                  {
                    route: "Los Angeles (LAX) → Changsha (CSX)",
                    price: "$649",
                    details: "1-stop • Unique China destination",
                  },
                  {
                    route: "New York (JFK) → Shanghai (PVG)",
                    price: "$749",
                    details: "Nonstop • A350 service",
                  },
                  {
                    route: "Chicago (ORD) → Chongqing (CKG)",
                    price: "$729",
                    details: "1-stop • Major Southwest China gateway",
                  },
                  {
                    route: "Las Vegas (LAS) → Beijing (PEK)",
                    price: "$679",
                    details: "Seasonal • Popular leisure route",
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
                      <p className="text-2xl font-bold text-[#FFB81C]">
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#003580] mb-8 text-center">
            Hainan Airlines — China's Premier 5-Star Airline
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 mx-auto">
            <p>
              Hainan Airlines is China's largest privately-owned airline and a
              Skytrax 5-Star rated carrier. Operating from its hubs at
              <strong> Beijing Capital (PEK) and Haikou (HAK)</strong>, it
              connects the U.S. to major Chinese cities and beyond with
              award-winning service.
            </p>
            <p>
              Known for its excellent service and modern fleet, Hainan Airlines
              offers competitive fares between North America and Asia with
              premium amenities.
            </p>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Why Fly with Hainan Airlines?
            </h3>
            <ul className="list-disc pl-6">
              <li>Nonstop flights from multiple U.S. cities to China</li>
              <li>
                Skytrax 5-Star rated service (one of only 10 airlines worldwide)
              </li>
              <li>Modern fleet including Boeing 787 and Airbus A350</li>
              <li>Competitive pricing compared to other Asian carriers</li>
              <li>
                Four-class service: Economy, Premium Economy, Business, First
              </li>
              <li>
                Generous baggage allowance (2 free checked bags in Economy)
              </li>
              <li>Complimentary meals and entertainment on all flights</li>
              <li>Member of the HNA Group airline alliance</li>
            </ul>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Fleet & Cabin Features
            </h3>
            <p>Hainan Airlines operates one of Asia's most modern fleets:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boeing 787 Dreamliner</strong>: 2-class
                (Business/Economy) on U.S. routes
              </li>
              <li>
                <strong>Airbus A350</strong>: Premium cabins with lie-flat seats
              </li>
              <li>
                <strong>Boeing 737 MAX</strong>: For domestic China connections
              </li>
            </ul>
            <p>
              Business Class features lie-flat seats, while Premium Economy
              offers extra legroom. All cabins include personal entertainment
              systems.
            </p>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Popular Connecting Destinations
            </h3>
            <p>Through Beijing and Shanghai, passengers can connect to:</p>
            <ul className="list-disc pl-6">
              <li>China: Guangzhou, Shenzhen, Chengdu, Xi'an</li>
              <li>Asia: Tokyo, Seoul, Bangkok, Singapore</li>
              <li>Europe: Berlin, Paris, Moscow, Brussels</li>
              <li>Australia/New Zealand: Sydney, Melbourne, Auckland</li>
            </ul>

            <h3 className="text-xl font-bold text-[#003580] mt-8">
              Hainan Airlines' U.S. Network
            </h3>
            <p>
              Hainan Airlines serves more U.S. cities than any other Chinese
              airline:
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Boston (BOS)</strong>: Nonstop to Beijing
              </li>
              <li>
                <strong>New York (JFK)</strong>: Nonstop to Shanghai
              </li>
              <li>
                <strong>Los Angeles (LAX)</strong>: To Changsha/Beijing
              </li>
              <li>
                <strong>Chicago (ORD)</strong>: To Chongqing/Beijing
              </li>
              <li>
                <strong>Las Vegas (LAS)</strong>: Seasonal to Beijing
              </li>
              <li>
                <strong>San Francisco (SFO)</strong>: To Beijing
              </li>
            </ul>

            <div className="mt-6 text-center">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#003580] hover:bg-[#00255C] text-white font-bold text-lg px-8 py-4 rounded-lg shadow-md transition-all inline-block"
              >
                Call Hainan Airlines Booking Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

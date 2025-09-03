"use client";

import { useMemo, useState } from "react";
import {
  Plane,
  ShieldCheck,
  BadgeCheck,
  Star,
  X,
  ChevronRight,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";

// Airline/agency specific branding configurations
const airlineBrands = {
  expedia: {
    name: "Expedia",
    colors: {
      primary: "#1a73e8",
      secondary: "#4285f4",
      text: "#ffffff",
      bg: "#f8f9fa",
    },
    logo: "/expedia-logo.svg",
    trustBadges: [
      "Price Match Guarantee",
      "Free Cancellation",
      "24/7 Customer Support",
    ],
  },
  jetblue: {
    name: "JetBlue",
    colors: {
      primary: "#00205b",
      secondary: "#6ec1e4",
      text: "#ffffff",
      bg: "#f0f8ff",
    },
    logo: "/jetblue-logo.svg",
    trustBadges: [
      "Mint® Premium Experience",
      "Free WiFi & Entertainment",
      "Most Legroom in Coach",
    ],
  },
  delta: {
    name: "Delta",
    colors: {
      primary: "#003366",
      secondary: "#c8102e",
      text: "#ffffff",
      bg: "#f5f5f5",
    },
    logo: "/delta-logo.svg",
    trustBadges: [
      "SkyMiles® Rewards",
      "Delta Comfort+®",
      "On-Time Performance Leader",
    ],
  },
  united: {
    name: "United",
    colors: {
      primary: "#0038a8",
      secondary: "#ff5d00",
      text: "#ffffff",
      bg: "#f7f7f7",
    },
    logo: "/united-logo.svg",
    trustBadges: ["United Polaris®", "Premier Access®", "Eco-Skies Commitment"],
  },
};

const topDestinations = [
  {
    city: "Las Vegas",
    code: "LAS",
    date: "Jul 06",
    price: 63.96,
    airline: "jetblue",
  },
  { city: "Kona", code: "KOA", date: "Jul 19", price: 89.76, airline: "delta" },
  {
    city: "Los Angeles",
    code: "LAX",
    date: "Jul 18",
    price: 93.96,
    airline: "united",
  },
  {
    city: "Burbank",
    code: "BUR",
    date: "Aug 14",
    price: 99.96,
    airline: "expedia",
  },
  {
    city: "Sacramento",
    code: "SMF",
    date: "Aug 21",
    price: 99.96,
    airline: "jetblue",
  },
  {
    city: "Denver",
    code: "DEN",
    date: "Jul 29",
    price: 100.48,
    airline: "delta",
  },
  {
    city: "Everett",
    code: "PAE",
    date: "Jul 10",
    price: 105.96,
    airline: "united",
  },
  {
    city: "Cincinnati",
    code: "CVG",
    date: "Aug 07",
    price: 107.39,
    airline: "expedia",
  },
  {
    city: "Myrtle Beach",
    code: "MYR",
    date: "Jul 29",
    price: 117.83,
    airline: "jetblue",
  },
];

const departureCities = [
  { city: "New York", code: "JFK" },
  { city: "Chicago", code: "ORD" },
  { city: "Los Angeles", code: "LAX" },
  { city: "Dallas", code: "DFW" },
  { city: "Miami", code: "MIA" },
  { city: "San Francisco", code: "SFO" },
  { city: "Seattle", code: "SEA" },
  { city: "Boston", code: "BOS" },
  { city: "Atlanta", code: "ATL" },
];

const getRandomFromArray = (arr) => arr[Math.floor(Math.random() * arr.length)];

const CheapFlightDeals = ({
  airline = "expedia",
  heading = "Best Flight Deals",
  subheading = "Exclusive deals from top U.S. airports",
  showAirlineLogo = true,
}) => {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const brand = airlineBrands[airline] || airlineBrands.expedia;

  // Filter deals for the selected airline if not "all"
  const filteredDeals = useMemo(() => {
    const deals =
      airline === "all"
        ? topDestinations
        : topDestinations.filter((dest) => dest.airline === airline);

    return deals.map((dest) => {
      const fromCity = getRandomFromArray(departureCities);
      return { ...dest, fromCity };
    });
  }, [airline]);

  const handleBookNow = (deal) => {
    setSelectedDeal(deal);
    setShowModal(true);

    setTimeout(() => {
      router.push(
        `/booking-error?from=${deal.fromCity.city}&fromCode=${deal.fromCity.code}&to=${deal.city}&toCode=${deal.code}&date=${deal.date}&price=${deal.price}&airline=${airline}`
      );
    }, 3000);
  };

  return (
    <>
      <section
        className="py-16 px-4 sm:px-6 lg:px-16"
        style={{ backgroundColor: brand.colors.bg }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            {showAirlineLogo && (
              <div className="flex justify-center items-center mb-4">
                <div className="h-10 w-32 relative">
                  {/* In a real app, you would use an actual logo image */}
                  <div
                    className="absolute inset-0 flex items-center justify-center font-bold text-lg"
                    style={{ color: brand.colors.primary }}
                  >
                    {brand.name}
                  </div>
                </div>
              </div>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              {heading}
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              {subheading}
            </p>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {brand.trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100"
              >
                <div
                  className="w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: brand.colors.primary }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {badge}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDeals.map((dest, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 border border-gray-100 relative ${
                  hoveredCard === index
                    ? "transform -translate-y-2 shadow-xl"
                    : ""
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Airline ribbon */}
                <div
                  className="absolute top-4 right-4 px-2 py-1 text-xs font-bold rounded-md text-white z-10"
                  style={{
                    backgroundColor:
                      airlineBrands[dest.airline]?.colors.primary ||
                      brand.colors.primary,
                  }}
                >
                  {airlineBrands[dest.airline]?.name || brand.name}
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {dest.city}{" "}
                        <span className="text-gray-500">({dest.code})</span>
                      </h3>
                      <p className="text-gray-600">
                        From {dest.fromCity.city} ({dest.fromCity.code})
                      </p>
                    </div>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: brand.colors.secondary + "20",
                        color: brand.colors.primary,
                      }}
                    >
                      One Way
                    </span>
                  </div>

                  <div className="flex items-center text-gray-700 mb-5">
                    <Plane
                      className="w-5 h-5 mr-2"
                      style={{ color: brand.colors.primary }}
                    />
                    <span className="font-medium">{dest.date}</span>
                  </div>

                  <div className="flex items-center justify-between border-t pt-4">
                    <div>
                      <span className="text-xs text-gray-500">
                        Starting from
                      </span>
                      <p
                        className="text-2xl font-bold"
                        style={{ color: brand.colors.primary }}
                      >
                        ${dest.price.toFixed(2)}
                        <span className="text-xs font-normal text-gray-500 ml-1">
                          incl. taxes
                        </span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleBookNow(dest)}
                      className="px-4 py-2 text-white font-medium rounded-lg transition-all shadow-sm hover:shadow-md flex items-center group"
                      style={{
                        backgroundColor: brand.colors.primary,
                        backgroundImage: `linear-gradient(to right, ${brand.colors.primary}, ${brand.colors.secondary})`,
                      }}
                    >
                      Book Now
                      <ChevronRight
                        size={18}
                        className="ml-1 transform group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDeals.length === 0 && (
            <div className="text-center py-12">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ backgroundColor: brand.colors.primary + "20" }}
              >
                <Zap
                  className="w-8 h-8"
                  style={{ color: brand.colors.primary }}
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No current deals available
              </h3>
              <p className="text-gray-600 mb-5">
                We couldn't find any deals for {brand.name} at this time.
              </p>
              <button className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                Check other airlines
              </button>
            </div>
          )}

          <div className="mt-10 text-center text-sm text-gray-500">
            <p>
              *Prices include all taxes & fees. No hidden charges. Fares are
              subject to availability. Last updated{" "}
              {new Date().toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
              .
            </p>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {showModal && selectedDeal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl relative animate-fade-in">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
              onClick={() => setShowModal(false)}
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center p-4">
              <div className="mb-5 animate-pulse">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: brand.colors.primary + "20" }}
                >
                  <Plane size={28} style={{ color: brand.colors.primary }} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Finding Your Flight...
              </h3>
              <p className="text-gray-600 mb-5">
                Searching for the best {brand.name} options from{" "}
                <span className="font-semibold">
                  {selectedDeal.fromCity.city} ({selectedDeal.fromCity.code})
                </span>{" "}
                to{" "}
                <span className="font-semibold">
                  {selectedDeal.city} ({selectedDeal.code})
                </span>{" "}
                on <span className="font-semibold">{selectedDeal.date}</span>
              </p>

              <div className="w-full mb-6">
                <div className="h-2.5 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full animate-progress-bar"
                    style={{
                      backgroundImage: `linear-gradient(to right, ${brand.colors.primary}, ${brand.colors.secondary})`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center text-sm text-gray-500">
                <ShieldCheck
                  className="w-4 h-4 mr-1"
                  style={{ color: brand.colors.primary }}
                />
                <span>Secure connection • No credit card required</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progress bar animation */}
      <style>{`
        @keyframes progressBar {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        .animate-progress-bar {
          transform-origin: left;
          animation: progressBar 2.5s cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};

export default CheapFlightDeals;

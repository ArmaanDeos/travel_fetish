"use client";

import Image from "next/image";
import { FaPlaneDeparture } from "react-icons/fa"; // Plane icon

const usaDeals = [
  {
    from: "New York, NY (JFK)",
    to: "Los Angeles, CA (LAX)",
    price: "$500",
  },
  {
    from: "Chicago, IL (ORD)",
    to: "Miami, FL (MIA)",
    price: "$320",
  },
  {
    from: "Dallas, TX (DFW)",
    to: "San Francisco, CA (SFO)",
    price: "$410",
  },
  {
    from: "Atlanta, GA (ATL)",
    to: "Seattle, WA (SEA)",
    price: "$390",
  },
];

const FlightRouteDeals = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/flight.jpg"
        alt="Flight Routes Background"
        layout="fill"
        objectFit="cover"
        className="z-0"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10 " />

      {/* Content Section */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-4">
          Fly United States
        </h1>
        <p className="text-lg md:text-2xl text-white mb-8 max-w-2xl">
          Top Routes At Unbeatable Prices!
        </p>

        {/* Deals Card Container */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 md:p-10 shadow-xl max-w-4xl w-full">
          <div className="grid gap-4 md:grid-cols-2">
            {usaDeals.map((deal, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between bg-white/10 border border-white/20 p-4 rounded-xl"
              >
                <div className="text-left text-white text-sm sm:text-base mb-2 sm:mb-0">
                  <p className="font-medium">From: {deal.from}</p>
                  <p className="font-medium">To: {deal.to}</p>
                </div>
                <div className="flex items-center gap-3">
                  <FaPlaneDeparture className="text-amber-400 text-lg" />
                  <p className="text-white text-lg font-bold">{deal.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightRouteDeals;

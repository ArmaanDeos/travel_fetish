"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Airlines Data
const airlines = [
  {
    name: "British Airways ",
    logo: "/images/logo/ba-logo.png",
    href: "/airlines/british-airways",
  },
  {
    name: "Air France / KLM",
    logo: "/images/logo/af-logo.png",
    href: "/airlines/air-france",
  },
  {
    name: "Lufthansa Airlines",
    logo: "/images/logo/luf-logo.png",
    href: "/airlines/lufthansa",
  },
  {
    name: "Emirates  Airlines",
    logo: "/images/logo/emi-logo.png",
    href: "/airlines/emirates",
  },
  {
    name: "Qatar Airways",
    logo: "/images/logo/qat-logo.png",
    href: "/airlines/qatar-airways",
  },
  {
    name: "Turkish Airlines",
    logo: "/images/logo/ta-logo.png",
    href: "/airlines/turkish-airlines",
  },
  {
    name: "United Airlines",
    logo: "/images/logo/un-logo.png",
    href: "/airlines/united-airlines",
  },
  {
    name: "American Airlines",
    logo: "/images/logo/aa-logo.png",
    href: "/airlines/american-airlines",
  },
  {
    name: "American Airlines",
    logo: "/images/logo/aa-logo.png",
    href: "/airlines/american-airlines",
  },
  {
    name: "Iceland Air Airlines",
    logo: "/images/logo/ice-logo.png",
    href: "/airlines/icelandair",
  },
  {
    name: "Saudia Airlines",
    logo: "/images/logo/sa-logo.png",
    href: "/airlines/saudia-airlines",
  },
  {
    name: "Ethiopian Airlines",
    logo: "/images/logo/ethi-logo.png",
    href: "/airlines/ethiopian-airlines",
  },
  {
    name: "TAP Portugal Airlines",
    logo: "/images/logo/tap-logo.png",
    href: "/airlines/portugal-airlines",
  },
  {
    name: "LOT Polish Airlines",
    logo: "/images/logo/lot-logo.png",
    href: "/airlines/lot-polish-airlines",
  },
  {
    name: "Southwest Airlines",
    logo: "/images/logo/so-logo.png",
    href: "/airlines/southwest-airlines",
  },
  {
    name: "FrenchBee Airlines",
    logo: "/images/logo/fb-logo.png",
    href: "/airlines/french-bee-airlines",
  },
  {
    name: "Jetblue Airlines",
    logo: "/images/logo/jb-logo.png",
    href: "/airlines/jetblue-airlines",
  },
  {
    name: "Alaska Airlines",
    logo: "/images/logo/als-logo.png",
    href: "/airlines/alaska-airlines",
  },
];

const AirlinesList = () => {
  return (
    <div className="min-h-screen bg-gray-50 mt-20">
      {/* Page Heading */}
      <div className="bg-[#004B87] text-white text-center py-10 shadow-md">
        <h1 className="text-3xl font-bold">Explore Top Airlines</h1>
        <p className="text-lg mt-2">
          Book flights with your favorite airlines and grab exclusive deals!
        </p>
      </div>

      {/* Airlines Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {airlines.map((airline, index) => (
            <motion.div
              key={index}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white rounded-none shadow-md hover:shadow-lg border border-gray-200 cursor-pointer p-4 flex items-center space-x-4"
            >
              <Link
                href={airline.href}
                className="flex items-center space-x-4 w-full"
              >
                <Image
                  src={airline.logo}
                  alt={airline.name}
                  width={60}
                  height={60}
                  className="object-contain"
                />
                <h2 className="text-lg font-semibold text-gray-800">
                  {airline.name}
                </h2>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AirlinesList;

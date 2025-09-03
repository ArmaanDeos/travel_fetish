"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { PhoneCall, PhoneForwarded } from "lucide-react";

const ExpediaModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkMobile = () => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth <= 768);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setIsOpen(true);
    }
  }, [pathname, isMobile]);

  if (!isMobile || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-9999999 bg-black/50 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-4 relative">
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-2 right-2 text-gray-500 hover:text-red-600 text-xl font-bold"
        >
          &times;
        </button>

        {/* Modal Content */}
        <div className="flex flex-col items-center gap-2">
          <Image
            src="/images/expedia-logo.jpg"
            width={300}
            height={100}
            alt="Expedia Logo"
            className="object-contain w-full max-w-xs"
          />
          <a
            href="tel:+1-866-750-4501"
            className="text-gray-500 text-lg font-medium animate-pulse"
          >
            Call Our Travel Experts Now!
          </a>
          <a
            href="tel:+1-866-750-4501"
            className="flex items-center gap-2 text-[#2560b0] font-extrabold tracking-wider text-2xl hover:text-blue-800 transition mt-2"
          >
            <PhoneCall className="w-8 h-8 text-red-600 mr-2" />
            +1-866-750-4501
          </a>
          <p className="text-gray-600 text-sm font-medium">
            24/7 Reservation Support
          </p>
        </div>

        {/* Services */}
        <h3 className="text-center text-lg font-bold mt-4">
          Call Now for Assistance
        </h3>

        <div className="grid grid-cols-2 gap-2 mt-4">
          {[
            "Ticket Booking",
            "Manage Booking",
            "Cancellation",
            "Customer Service",
          ].map((service, index) => (
            <a
              key={index}
              href="tel:+1-866-750-4501"
              className="block p-2 bg-[#2560b0] text-white rounded-lg text-center font-semibold text-sm tracking-wider hover:bg-[#2560b1] transition"
            >
              {service}
            </a>
          ))}
        </div>

        {/* Support Image */}
        <div className="flex justify-center mt-4">
          <Image
            src="/images/mp-img.jpg"
            width={300}
            height={100}
            alt="Support Team"
            className="object-contain w-full max-w-xs"
          />
        </div>

        {/* Call Button */}
        <div className="flex items-center justify-center gap-4 mt-5 rounded-2xl">
          <a
            href="tel:+1-866-750-4501"
            className="text-white bg-[#ff6e03] font-bold py-4 px-4 rounded flex items-center gap-4 w-full max-w-sm"
          >
            <span className="flex items-center justify-center w-10 h-10 bg-white text-[#2560b0] shadow-lg rounded-xl">
              <PhoneForwarded className="w-5 h-5" />
            </span>
            <div className="flex flex-col text-sm">
              <p className="font-extralight">Phone Offer Only</p>
              <p className="font-bold tracking-wide text-lg">+1-866-750-4501</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ExpediaModal;

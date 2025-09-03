"use client";

import { FaPhoneAlt, FaLock, FaClock, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

export default function GenericBanner({ title, subtitle, backgroundImage }) {
  return (
    <div
      className="relative text-white"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-black/60 w-full h-full absolute top-0 left-0" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-bold font-heading mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl opacity-90 mb-6 font-subheading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {subtitle}
        </motion.p>

        {/* Call to Action */}
        <motion.div
          className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 px-6 py-3 rounded-full text-white font-medium text-lg shadow-lg transition-all"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <a href="tel:+1-877-359-1307">Call +1-877-359-1307 to Book Now</a>
        </motion.div>

        {/* Trust Signals */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/90">
          <div className="flex items-center gap-2">
            <FaClock className="text-accent" />
            24/7 Customer Support
          </div>
          <div className="flex items-center gap-2">
            <FaLock className="text-accent" />
            Secure Phone Booking
          </div>
          <div className="flex items-center gap-2">
            <FaStar className="text-accent" />
            Trusted by Thousands
          </div>
        </div>
      </div>
    </div>
  );
}

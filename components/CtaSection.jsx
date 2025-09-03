"use client";

import { PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CallToBookCTA({
  title = "Didn’t Find the Right Category?",
  description = "Not every perfect flight fits into a box. Our travel experts are ready to help you discover unbeatable deals tailored to your needs—just give us a call!",
  buttonLabel = "Call Now for a Custom Deal",
  phoneNumber = "+1-(844) 915-7700",
  subtext = "Call us 24/7 — we're here to help you fly smarter.",
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="mt-16 px-4 sm:px-6 md:px-8 py-10 sm:py-12 max-w-screen-lg mx-auto rounded-2xl shadow-md text-center relative"
      style={{
        background:
          "linear-gradient(to right, #141e30 0%, #243b55 51%, #141e30 100%)",
      }}
    >
      {/* Top left Icons */}
      <div className="absolute top-0 left-0 hidden sm:block">
        <Image
          src="/images/bg-02.png"
          width={100}
          height={100}
          alt="phone call"
        />
      </div>
      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4">
        {title}
      </h3>

      <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl mx-auto mb-6 leading-relaxed">
        {description}
      </p>

      <motion.a
        whileHover={{ scale: 1.05 }}
        href={`tel:${phoneNumber}`}
        className="inline-flex flex-wrap justify-center items-center gap-2 sm:gap-3 px-5 sm:px-6 py-3 rounded-md text-white bg-primary-red hover:bg-gray-900 transition text-base sm:text-lg font-medium shadow-lg"
      >
        <PhoneCall className="w-5 h-5" />
        {buttonLabel}
      </motion.a>

      <p className="mt-4 text-xs sm:text-sm text-green-400">{subtext}</p>
      {/* Bottom right Icons */}
      <div className="absolute bottom-0 right-0 hidden sm:block">
        <Image
          src="/images/bg-01.png"
          width={100}
          height={100}
          alt="phone call"
        />
      </div>
    </motion.section>
  );
}

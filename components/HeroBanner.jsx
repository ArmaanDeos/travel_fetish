"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaChevronDown,
  FaHeadset,
  FaPhoneAlt,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";
import Link from "next/link";

export default function HeroBanner({
  heading = "Book with Confidence – Trusted by 50,000+ Travelers",
  subheading = "Exclusive Phone-Only Deals & 24/7 Real Human Support",
  showForm = true,
  imagePath = "/images/airport-bg.jpg",
  overlayColor = "bg-black/40",
  ctaText = "Call Now for Exclusive Deals",
  ctaPhone = "+1-866-750-4501",
}) {
  return (
    <section className="relative w-full h-[40vh] md:h-[80vh] min-h-[300px] max-h-[800px] overflow-hidden top-[20px] md:top-[70px]">
      {/* Optimized Background Image with Parallax Effect */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <motion.div
          className="w-full h-full"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src={imagePath}
            alt="Trusted Travel Booking"
            fill
            className="object-cover"
            priority
            quality={100}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
        </motion.div>

        {/* Premium Gradient Overlay */}
        <div className={`absolute inset-0 ${overlayColor}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 max-w-4xl xl:max-w-7xl px-4">
          {/* Premium Animated Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight "
          >
            {heading}
          </motion.h2>

          {/* Animated Subheading with Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden md:relative"
          >
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent rounded-full" />
            <p className="text-xl md:text-2xl lg:text-2xl text-white/90 font-medium max-w-4xl mx-auto">
              {subheading}
            </p>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 flex flex-wrap justify-center items-center gap-4 text-white/90"
          >
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <FaShieldAlt className="text-primary-300" />
              <span className="text-sm md:text-base">100% Protected</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <FaStar className="text-yellow-400" />
              <span className="text-sm md:text-base">5-Star Rated</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <FaHeadset className="text-primary-300" />
              <span className="text-sm md:text-base">24/7 Support</span>
            </div>
          </motion.div>

          {/* Premium CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 md:mt-12 hidden md:block"
          >
            <a
              href={`tel:${ctaPhone.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold rounded-xl shadow-2xl hover:shadow-primary-500/30 transition-all duration-300 transform hover:scale-105 group"
            >
              <span className="relative z-10 flex items-center">
                <FaPhoneAlt className="mr-3 text-lg" />
                <span>{ctaText}</span>
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white/50 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
              </span>
              <span className="absolute inset-0 border-2 border-white/30 rounded-xl group-hover:border-white/50 transition-all duration-300"></span>
            </a>
            <p className="mt-4 text-white/80 text-sm md:text-base">
              Only {ctaPhone} - Limited Time Offer
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

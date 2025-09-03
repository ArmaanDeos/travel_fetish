"use client";

import {
  FaUserShield,
  FaMapMarkedAlt,
  FaHandshake,
  FaGlobeAmericas,
  FaHeadset,
  FaLock,
  FaPhoneAlt,
  FaStar,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhyChooseTravelfetish() {
  const features = [
    {
      icon: <FaUserShield className="text-white text-2xl" />,
      title: "Trusted Travel Experts",
      desc: "Our team of seasoned advisors helps you plan with confidence — no bots, just real people who care about your journey.",
      trustBadge: "Human Support",
    },
    {
      icon: <FaGlobeAmericas className="text-white text-2xl" />,
      title: "Worldwide Access",
      desc: "Get curated flights to 200+ global destinations with personalized attention and premium route options.",
      trustBadge: "Global Reach",
    },
    {
      icon: <FaLock className="text-white text-2xl" />,
      title: "Secure Booking System",
      desc: "We use bank-grade SSL encryption and adhere to global compliance standards to protect your data at every step.",
      trustBadge: "Secure & Certified",
    },
    {
      icon: <FaMapMarkedAlt className="text-white text-2xl" />,
      title: "Tailored Itineraries",
      desc: "Whether business or leisure, we design every itinerary to match your lifestyle and preferences—seamlessly.",
      trustBadge: "Tailor-Made",
    },
    {
      icon: <FaHandshake className="text-white text-2xl" />,
      title: "Transparent Fares",
      desc: "No hidden charges. No last-minute surprises. Just honest pricing and expert booking support at every step.",
      trustBadge: "No Hidden Fees",
    },
    {
      icon: <FaHeadset className="text-white text-2xl" />,
      title: "24/7 Concierge Support",
      desc: "Enjoy round-the-clock assistance from our award-winning support team. Your comfort is our priority.",
      trustBadge: "Always Available",
    },
  ];

  return (
    <section
      className="bg-gradient-to-b from-white to-gray-50 py-16 px-4 md:px-20 mt-20"
      id="why-travelfetish"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <FaUserShield />
            Safe, Simple & Personalized Travel
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Travelers Choose{" "}
            <span className="text-success">Travelfetish</span>
          </h2>
          <p className="text-lg text-dark max-w-3xl mx-auto">
            We go beyond bookings—delivering thoughtful support, seamless
            service, and peace of mind on every journey.
          </p>
        </motion.div>

        {/* Feature Cards - 3 Column */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all relative"
            >
              {/* Trust Badge */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                {item.trustBadge}
              </div>

              {/* Icon */}
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

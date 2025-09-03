"use client";
import { motion } from "framer-motion";
import {
  Phone,
  Plane,
  ShieldCheck,
  CalendarCheck,
  Users,
  BadgeCheck,
  Zap,
  Wallet,
  Globe,
  Award,
  ThumbsUp,
} from "lucide-react";

const FlightBookingHero = () => {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-accent rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-6 shadow-sm">
                <div className="flex items-center">
                  <BadgeCheck className="mr-2" size={18} />
                  <span className="text-sm font-medium">
                    Trusted by 500K+ Travelers Worldwide
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                <span className="">Exclusive Flight Deals</span> Only Available
                by Phone
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-lg">
                Our travel specialists unlock <strong>hidden discounts</strong>{" "}
                and <strong>personalized itineraries</strong> you won't find
                online. Save up to <span className="font-bold">40% more</span>{" "}
                when you call today!
              </p>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+1-866-750-4501"
                  className="flex items-center justify-center gap-3 bg-green-600 text-white px-8 py-4 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Phone className="animate-pulse" size={20} />
                  <div className="text-center">
                    <div className="text-xs">Call Now For Best Deals</div>
                    <div className="text-lg">+1-866-750-4501</div>
                  </div>
                </a>
                <div className="flex items-center justify-center gap-2 bg-white border border-blue-100 px-4 py-3 rounded-lg shadow-sm">
                  <ThumbsUp className="text-blue-500" size={18} />
                  <span className="text-sm font-medium text-gray-700">
                    No Booking Fees
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6"
            >
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all flex items-center gap-3 hover:shadow-md">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Zap className="text-blue-600" size={20} />
                </div>
                <div>
                  <div className="font-bold text-gray-800">Instant Booking</div>
                  <div className="text-xs text-gray-500">
                    Confirmed instantly
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all flex items-center gap-3 hover:shadow-md">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Wallet className="text-blue-600" size={20} />
                </div>
                <div>
                  <div className="font-bold text-gray-800">Price Guarantee</div>
                  <div className="text-xs text-gray-500">No hidden fees</div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all flex items-center gap-3 hover:shadow-md">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Award className="text-blue-600" size={20} />
                </div>
                <div>
                  <div className="font-bold text-gray-800">Award-Winning</div>
                  <div className="text-xs text-gray-500">5-star service</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Visual Elements */}
          <motion.div className="relative hidden md:block">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full opacity-20 filter blur-xl"></div>
            <div className="relative bg-white p-8 rounded-xl shadow-lg border border-gray-100 transform transition-all hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center shadow-sm">
                  <Plane className="text-blue-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-800">
                  Why Book With Us?
                </h3>
              </div>

              <ul className="space-y-4">
                <motion.li
                  className="flex items-start gap-3 p-3 hover:bg-blue-50 rounded-lg transition-all"
                  whileHover={{ x: 5 }}
                >
                  <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                    <Phone className="text-blue-600" size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">
                      Exclusive Phone Discounts
                    </h4>
                    <p className="text-sm text-gray-500">
                      Save 10-40% more than online prices
                    </p>
                  </div>
                </motion.li>
                <motion.li
                  className="flex items-start gap-3 p-3 hover:bg-blue-50 rounded-lg transition-all"
                  whileHover={{ x: 5 }}
                >
                  <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                    <CalendarCheck className="text-blue-600" size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">
                      Flexible Booking Options
                    </h4>
                    <p className="text-sm text-gray-500">
                      Free changes on most tickets
                    </p>
                  </div>
                </motion.li>
                <motion.li
                  className="flex items-start gap-3 p-3 hover:bg-blue-50 rounded-lg transition-all"
                  whileHover={{ x: 5 }}
                >
                  <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                    <ShieldCheck className="text-blue-600" size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">
                      Travel Protection
                    </h4>
                    <p className="text-sm text-gray-500">
                      Real experts helping you 24/7
                    </p>
                  </div>
                </motion.li>
                <motion.li
                  className="flex items-start gap-3 p-3 hover:bg-blue-50 rounded-lg transition-all"
                  whileHover={{ x: 5 }}
                >
                  <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                    <Globe className="text-blue-600" size={16} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">
                      Global Coverage
                    </h4>
                    <p className="text-sm text-gray-500">
                      Access to 500+ airlines worldwide
                    </p>
                  </div>
                </motion.li>
              </ul>

              <motion.div
                className="mt-8 bg-gradient-to-r from-blue-50 to-blue-100 p-5 rounded-xl border border-blue-200 shadow-inner"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-full shadow-sm">
                    <BadgeCheck className="text-blue-600" size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-800 text-lg">
                      Limited-Time Offer!
                    </h4>
                    <p className="text-sm text-blue-600 font-medium">
                      Call now and mention code{" "}
                      <span className="font-bold">"FLYSAVE25"</span> for extra
                      $25 off!
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-gray-500"
        >
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-blue-600">4.9</div>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>
            <div className="text-sm">(2,483 reviews)</div>
          </div>
          <div className="h-6 w-px bg-gray-200"></div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-blue-500" />
            <span>SSL Secure Booking</span>
          </div>
          <div className="h-6 w-px bg-gray-200"></div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 relative">
              <Globe className="text-blue-500 absolute" />
            </div>
            <span>Global Travel Partners</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Star = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
      clipRule="evenodd"
    />
  </svg>
);

export default FlightBookingHero;

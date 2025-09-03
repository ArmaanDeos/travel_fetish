"use client";
import { motion } from "framer-motion";
import { Phone, Zap, ArrowRight, Plane, MapPin } from "lucide-react";
import Link from "next/link";

export default function GenericContent() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight"
        >
          Discover Cheap Flights & Exclusive Travel Deals with{" "}
          <span className="text-success">TravelFetish</span>
        </motion.h1>

        {/* Introduction Paragraph */}
        <article className="mt-4 space-y-4 text-md text-gray-700">
          <p>
            <strong>TravelFetish</strong> is your one-stop destination for cheap
            flight tickets, last-minute airfares, and flexible booking options.
            Whether you're flying for a weekend getaway or an international
            adventure, we help you compare prices across major airlines like
            Delta, American, United, and Southwest.
          </p>
          <p>
            From <em>New York to Los Angeles</em>, <em>Boston to Dallas</em>, or{" "}
            <em>San Francisco to Chicago</em>—TravelFetish gives you real-time
            deals with <strong>no hidden fees</strong>. Book one-way,
            round-trip, or multi-city flights directly on our user-friendly
            platform.
          </p>
          <p>
            Enjoy peace of mind with <strong>free 24-hour cancellations</strong>{" "}
            on most flights, easy change policies, and dedicated travel agents
            available 24/7. Our booking engine is fast, secure, and built to
            save you time and money.
          </p>
          <p>
            Need extra support? We specialize in <strong>senior travel</strong>,{" "}
            <strong>pet-friendly flights</strong>, and{" "}
            <strong>group travel coordination</strong>. From family vacations to
            corporate bookings, our personalized service makes your trip
            stress-free.
          </p>
          <p>
            So why wait? Start your journey with <strong>TravelFetish</strong>
            —the smart way to book flights that fit your lifestyle and budget.
          </p>
        </article>
      </div>

      {/* Feature Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-10 max-w-6xl mx-auto space-y-10 text-left"
      >
        {/* Why TravelFetish? */}
        <section className="grid md:grid-cols-2 gap-6">
          <article className="bg-white border border-blue-100 p-6 shadow-sm">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2 mb-4 text-lg">
              <Zap className="text-success" size={20} />
              Why Choose TravelFetish?
            </h2>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                Compare real-time airfares from multiple airlines
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                Free cancellations within 24 hours on most tickets
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                Options for seniors, pets, and group travel
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                24/7 human support for urgent or custom requests
              </li>
            </ul>
          </article>

          {/* Booking Experience */}
          <article className="bg-white border border-blue-100 p-6 shadow-sm">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2 mb-4 text-lg">
              <Plane className="text-success" size={20} />
              Seamless Booking Experience
            </h2>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                Hassle-free flight changes and cancellations
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                Transparent pricing – no hidden costs
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                Instant booking confirmations & secure payments
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="text-success mt-1" size={16} />
                Works with major US & international airlines
              </li>
            </ul>
          </article>
        </section>

        {/* Route Details */}
        <section className="bg-gradient-to-r from-blue-50 to-white border border-blue-100 p-6 shadow-inner">
          <h2 className="font-semibold text-gray-900 flex items-center gap-2 mb-4 text-lg">
            <MapPin className="text-success" size={20} />
            Popular Routes & Travel Services
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <ul className="space-y-2">
                <li>✓ New York (NYC) → Los Angeles (LAX)</li>
                <li>✓ Boston (BOS) → Dallas (DAL)</li>
                <li>✓ San Francisco (SFO) → Chicago (ORD)</li>
                <li>✓ Miami (MIA) → Seattle (SEA)</li>
              </ul>
            </div>
            <div>
              <ul className="space-y-2">
                <li>✓ Flexible date changes available</li>
                <li>✓ Senior discounts on select airlines</li>
                <li>✓ Cabin-approved pet travel services</li>
                <li>✓ Group & bulk flight booking assistance</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <Link href="tel:+1-866-750-4501">
          <div className="mt-12 bg-accent/10 border border-blue-200 p-6 flex items-start gap-4">
            <div className="bg-accent p-3 rounded-full text-white">
              <Phone size={20} />
            </div>
            <div>
              <h3 className="font-bold text-blue-800 mb-1">
                Limited-Time Phone Deal
              </h3>
              <p className="text-sm text-blue-700">
                Call <strong>+1-866-750-4501</strong> and mention promo code{" "}
                <strong>"FLYFETISH25"</strong> to get <strong>$25 OFF</strong>{" "}
                your flight booking. Book smart, book now!
              </p>
            </div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
}

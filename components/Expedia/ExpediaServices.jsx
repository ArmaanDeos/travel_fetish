"use client";

import { PlaneTakeoff, PhoneCall, CalendarClock, Percent } from "lucide-react";

export default function ExpediaServices() {
  return (
    <section className="py-12 bg-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Phone Exclusive Deals */}
          <div className="text-center">
            <div className="mx-auto w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <PhoneCall className="text-blue-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Phone Exclusive Deals
            </h3>
            <p className="text-gray-600 mb-3 max-w-md mx-auto">
              Call now to unlock special fares not available online.
            </p>
            <a
              href="tel:+1-(888)-370-1612"
              className="text-blue-600 font-medium hover:underline"
            >
              +1-866-750-4501
            </a>
          </div>

          {/* Expert Assistance */}
          <div className="text-center">
            <div className="mx-auto w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CalendarClock className="text-green-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Expert Booking Help
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Our travel professionals provide personalized booking assistance.
            </p>
          </div>

          {/* Instant E-Tickets */}
          <div className="text-center">
            <div className="mx-auto w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <PlaneTakeoff className="text-purple-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Instant E-Tickets
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Receive your confirmed e-tickets within minutes of booking.
            </p>
          </div>

          {/* Call for $20 Off */}
          <div className="text-center">
            <div className="mx-auto w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <Percent className="text-red-600" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Save $20 Instantly
            </h3>
            <p className="text-gray-600 mb-3 max-w-md mx-auto">
              Mention promo code &quot;FLY20&quot; when calling to save on your
              booking.
            </p>
            <a
              href="tel:+1-(888)-370-1612"
              className="text-red-600 font-medium hover:underline"
            >
              Call +1-866-750-4501
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

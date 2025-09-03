"use client";
import { Star, Phone } from "lucide-react";

export default function AirlineTestimonials({
  airlineName = "Icelandair",
  brandColor = "#00205B",
  testimonials = [],
  phoneNumber = "+1-866-750-4501",
}) {
  const stars = [...Array(5)];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-3">
            What Travelers Say About {airlineName}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real reviews from Travelfetish flyers who booked with {airlineName}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-6 shadow hover:shadow-md transition-all"
            >
              <div className="flex items-center mb-4">
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.location}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-4">“{t.review}”</p>

              <div className="flex items-center text-yellow-500 mb-2">
                {stars.map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>

              <span className="text-xs text-gray-400">
                Flew with {airlineName} · Verified Booking
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Join thousands of happy travelers who booked with Travelfetish
          </h3>
          <a
            href="tel:+1-866-750-4501"
            className="inline-flex items-center px-6 py-3 rounded-full text-white font-bold shadow-lg transition-all"
            style={{
              backgroundColor: brandColor,
              boxShadow: `${brandColor}40 0px 4px 8px`,
            }}
          >
            <Phone className="w-4 h-4 mr-2" />
            Call Now: {phoneNumber}
          </a>
        </div>
      </div>
    </section>
  );
}

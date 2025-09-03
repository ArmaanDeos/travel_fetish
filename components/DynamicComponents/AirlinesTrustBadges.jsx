"use client";
import {
  ShieldCheck,
  PlaneLanding,
  TimerReset,
  RefreshCw,
  Phone,
} from "lucide-react";

export default function AirlineTrustBadges({
  airlineName = "Icelandair",
  brandColor = "#06196b",
}) {
  const iconClass = "w-8 h-8";
  const badgeBg = `${brandColor}1A`;
  const badgeHoverBg = `${brandColor}33`;

  const badges = [
    {
      icon: <ShieldCheck className={`${iconClass} text-[${brandColor}]`} />,
      title: `Trusted ${airlineName} Booking Partner`,
      desc: `Book directly through our verified and secure flight reservation platform.`,
    },
    {
      icon: <PlaneLanding className={`${iconClass} text-[${brandColor}]`} />,
      title: "Flexible Travel Options",
      desc: "Enjoy one-way, round-trip, and multi-city itineraries with ease.",
    },
    {
      icon: <TimerReset className={`${iconClass} text-[${brandColor}]`} />,
      title: "Fast, Convenient Flights",
      desc: "Short layovers and smooth connections get you there faster.",
    },
    {
      icon: <RefreshCw className={`${iconClass} text-[${brandColor}]`} />,
      title: "24-Hour Free Cancellation",
      desc: "Book now, change your mind later — full refund within 24 hours.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#F8FAFC] to-[#E6F2FF] py-16 px-4 mt-10">
      <div className="max-w-7xl mx-auto">
        {/* Title Section */}
        <div className="text-center mb-12">
          <span
            className="inline-block text-sm font-semibold px-4 py-1 rounded-full mb-3"
            style={{
              backgroundColor: `${brandColor}1A`, // 10% transparent
              color: brandColor,
            }}
          >
            WHY CHOOSE {airlineName.toUpperCase()}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-4">
            Fly With Confidence
          </h2>
          <p className="text-lg text-[#00205B]/80 max-w-2xl mx-auto">
            Experience premium transatlantic travel with our unbeatable benefits
          </p>
        </div>

        {/* Badge Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-opacity-50 transition-all shadow-sm hover:shadow-md group"
              style={{ borderColor: `${brandColor}33` }}
            >
              <div className="p-6 pb-4">
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-lg mb-4 group-hover:bg-opacity-20 transition-colors"
                  style={{
                    backgroundColor: `${brandColor}1A`,
                  }}
                >
                  {badge.icon}
                </div>
                <h3 className="text-xl font-bold text-[#00205B] mb-2">
                  {badge.title}
                </h3>
                <p className="text-[#00205B]/80 mb-4">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+1-866-750-4501"
              className="text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg hover:shadow-lg"
              style={{
                backgroundColor: brandColor,
              }}
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now: +1-866-750-4501
            </a>
            <button
              className="bg-white hover:bg-gray-50 text-[#00205B] font-semibold py-4 px-8 rounded-lg flex items-center justify-center transition-colors border-2 shadow-sm"
              style={{
                borderColor: brandColor,
                color: brandColor,
              }}
            >
              Get Instant Quote
            </button>
          </div>
          <p className="text-sm text-[#00205B]/70 mt-4">
            Speak with our {airlineName} specialists today
          </p>
        </div>
      </div>
    </section>
  );
}

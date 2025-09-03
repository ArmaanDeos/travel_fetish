import {
  ShieldCheck,
  PlaneLanding,
  TimerReset,
  RefreshCw,
  Phone,
} from "lucide-react";

export default function IcelandairTrustBadges() {
  const badges = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-[#06196b]" />,
      title: "Official Icelandair Booking Partner",
      desc: "Book with confidence through our authorized platform",
    },
    {
      icon: <PlaneLanding className="w-8 h-8 text-[#06196b]" />,
      title: "Free Iceland Stopover",
      desc: "7 days in Reykjavík at no extra airfare cost",
    },
    {
      icon: <TimerReset className="w-8 h-8 text-[#06196b]" />,
      title: "Fast Transatlantic Flights",
      desc: "Most connections under 2 hours in KEF",
    },
    {
      icon: <RefreshCw className="w-8 h-8 text-[#06196b]" />,
      title: "Risk-Free Booking",
      desc: "24-hour free cancellation on all fares",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#F8FAFC] to-[#E6F2FF] py-16 px-4 mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#06196b]/10 text-[#06196b] text-sm font-semibold px-4 py-1 rounded-full mb-3">
            WHY CHOOSE ICELANDAIR
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-4">
            Fly With Confidence
          </h2>
          <p className="text-lg text-[#00205B]/80 max-w-2xl mx-auto">
            Experience premium transatlantic travel with our unbeatable benefits
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#06196b]/50 transition-all shadow-sm hover:shadow-md group"
            >
              <div className="p-6 pb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-[#06196b]/10 rounded-lg mb-4 group-hover:bg-[#06196b]/20 transition-colors">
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

        {/* Conversion-focused CTA */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="bg-[#00205B] hover:bg-[#001540] text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg hover:shadow-[#00205B]/30">
              <Phone className="w-5 h-5 mr-2" />
              Call Now: 1-800-ICELAND
            </button>
            <button className="bg-white hover:bg-gray-50 text-[#00205B] font-semibold py-4 px-8 rounded-lg flex items-center justify-center transition-colors border-2 border-[#00205B] shadow-sm">
              Get Instant Quote
            </button>
          </div>
          <p className="text-sm text-[#00205B]/70 mt-4">
            Speak with our Icelandair specialists today
          </p>
        </div>
      </div>
    </section>
  );
}

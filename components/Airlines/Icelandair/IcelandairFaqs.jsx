"use client";
import { ChevronDown, Plane, Utensils, Tv, Ticket, MapPin } from "lucide-react";
import { useState } from "react";

export default function IcelandairFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Can I stop over in Iceland for free?",
      answer:
        "Yes, Icelandair allows free stopovers in Reykjavík for up to 7 days at no additional airfare cost. This unique program lets you explore Iceland's waterfalls, glaciers, and hot springs between your flights.",
      icon: <Plane className="w-5 h-5 text-[#06196b]" />,
    },
    {
      question: "Is Icelandair a full-service airline?",
      answer:
        "Yes, Icelandair offers full-service flights with complimentary meals in Saga Class (Business). Economy passengers can purchase meals or bring their own. All flights feature free seat selection, carry-on baggage, and inflight entertainment options.",
      icon: <Utensils className="w-5 h-5 text-[#06196b]" />,
    },
    {
      question: "Do I earn miles with Icelandair?",
      answer:
        "Yes, through the Saga Club frequent flyer program. Earn points on every flight that can be redeemed for tickets, upgrades, and more. Members also enjoy priority check-in and extra baggage allowances.",
      icon: <Ticket className="w-5 h-5 text-[#06196b]" />,
    },
    {
      question: "What airports in the U.S. does Icelandair serve?",
      answer:
        "Icelandair operates from multiple U.S. gateways including Boston (BOS), New York (JFK/EWR), Chicago (ORD), Denver (DEN), Seattle (SEA), Dallas (DFW), Minneapolis (MSP), and Washington (IAD). Seasonal routes may vary.",
      icon: <MapPin className="w-5 h-5 text-[#06196b]" />,
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#00205B] mb-4">
            Icelandair Frequently Asked Questions
          </h2>
          <p className="text-lg text-[#00205B]/80">
            Get answers about booking, flights, and our unique stopover program
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 transition-all duration-200"
            >
              <button
                className={`w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors ${
                  activeIndex === index ? "bg-gray-50" : ""
                }`}
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-${index}`}
              >
                <div className="flex items-start">
                  <div className="mr-4 mt-0.5">{faq.icon}</div>
                  <h3 className="text-lg font-semibold text-[#00205B]">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#06196b] transition-transform duration-200 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id={`faq-${index}`}
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  activeIndex === index ? "max-h-96 pb-6" : "max-h-0"
                }`}
              >
                <div className="pl-10 border-l-2 border-[#06196b]">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

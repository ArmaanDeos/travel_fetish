"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Phone,
  Ticket,
  Luggage,
  Clock,
  User,
  Plane,
  CreditCard,
} from "lucide-react";

const AirlineFAQ = ({ airline }) => {
  const faqs = [
    {
      icon: <Ticket className="w-5 h-5 text-blue-600" />,
      question: `How to find the best ${airline} flight deals?`,
      answer: `Book 3-6 months in advance for international flights or 1-3 months for domestic. Consider flying on Tuesdays/Wednesdays for lower fares. Sign up for ${airline} newsletters and check our deals page regularly. For exclusive unpublished deals, call +1-866-750-4501.`,
    },
    {
      icon: <Clock className="w-5 h-5 text-blue-600" />,
      question: `What is ${airline}'s flight change policy?`,
      answer: `${airline} allows free changes on most fares within 24 hours of booking. After that, changes cost $0-$400 depending on fare type. Basic economy tickets are generally non-changeable. Same-day changes cost $75-$200.`,
    },
    {
      icon: <CreditCard className="w-5 h-5 text-blue-600" />,
      question: `What payment methods does ${airline} accept?`,
      answer: `${airline} accepts all major credit/debit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, and ${airline} gift cards. Some international bookings may accept bank transfers.`,
    },
    {
      icon: <Luggage className="w-5 h-5 text-blue-600" />,
      question: `What is ${airline}'s baggage allowance?`,
      answer: `Economy: 1 personal item + 1 carry-on (max 22x14x9in). Checked bags: 1st bag $30-$35, 2nd bag $40-$45 (23kg/50lb each). Premium cabins include 2-3 checked bags. Oversize fees apply for bags over 62 linear inches.`,
    },
    {
      icon: <User className="w-5 h-5 text-blue-600" />,
      question: `How to select seats on ${airline} flights?`,
      answer: `Seat selection opens after booking through 'Manage My Trip'. Standard seats cost $10-$50 extra. Exit rows and premium seats cost more. Basic economy seats are assigned at check-in. Families with children get free seat assignments.`,
    },
    {
      icon: <Plane className="w-5 h-5 text-blue-600" />,
      question: `What is ${airline}'s cancellation policy?`,
      answer: `24-hour free cancellation for all tickets. Refundable fares get full refunds; non-refundable get credit. Basic economy tickets are non-refundable. Cancellation fees range from $0-$400 depending on fare type and timing.`,
    },
    {
      icon: <Phone className="w-5 h-5 text-blue-600" />,
      question: `How to contact ${airline} customer service?`,
      answer: `Call +1-866-750-4501 (24/7 support). Wait times are shortest early morning (6-8am local time). For faster service, use the ${airline} app chat or Twitter support @${airline}Help. Airport ticket counters can assist with urgent issues.`,
    },
    {
      icon: <Clock className="w-5 h-5 text-blue-600" />,
      question: `How early should I arrive for my ${airline} flight?`,
      answer: `Domestic: 2 hours before departure. International: 3 hours. Allow extra time for peak travel periods. Check-in closes 45 minutes before departure for domestic, 60 minutes for international flights.`,
    },
    {
      icon: <Ticket className="w-5 h-5 text-blue-600" />,
      question: `Does ${airline} offer military discounts?`,
      answer: `Yes, ${airline} offers special fares for active military (with ID) and veterans. Discounts vary by route. Military baggage allowance includes 3 free checked bags (up to 100lbs total). Call +1-866-750-4501 for military bookings.`,
    },
    {
      icon: <User className="w-5 h-5 text-blue-600" />,
      question: `Can I change the name on my ${airline} ticket?`,
      answer: `Name changes are generally not permitted due to security policies. Minor corrections (up to 3 letters) may be allowed with documentation. For major changes, you'll typically need to cancel and rebook (fees may apply).`,
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            {airline} Flight Information
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about booking with {airline}
          </p>
        </div>

        <div
          itemScope
          itemType="https://schema.org/FAQPage"
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFAQ(index)}
                itemProp="name"
                className={`w-full flex items-center justify-between text-left p-5 font-medium transition-colors ${
                  openIndex === index ? "bg-blue-50" : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-start">
                  <span className="mr-3 mt-0.5">{faq.icon}</span>
                  <span className="text-lg text-gray-800">{faq.question}</span>
                </div>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-blue-600 shrink-0" />
                )}
              </button>

              <div
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
                className={`px-5 pb-5 text-gray-700 transition-all duration-300 ${
                  openIndex === index ? "block" : "hidden"
                }`}
              >
                <div className="pl-8 border-l-2 border-blue-200 py-4">
                  <p itemProp="text" className="text-gray-700">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-600 mb-4">
            Still have questions about {airline} flights?
          </p>
          <a
            href="tel:+1-866-750-4501"
            className="inline-flex items-center px-6 py-3 bg-blue-800 hover:bg-blue-900 text-white font-medium rounded-lg shadow-sm transition-colors"
          >
            <Phone className="w-5 h-5 mr-2" />
            Call Our Flight Experts
          </a>
        </div>
      </div>
    </section>
  );
};

export default AirlineFAQ;

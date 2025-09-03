"use client";
import Head from "next/head";
import { FaQuestionCircle, FaPlus, FaMinus } from "react-icons/fa";
import { useState } from "react";

const faqs = [
  {
    question: "Can I book a flight over the phone?",
    answer:
      "Yes! At Travelfetish, we specialize in flight bookings via phone. Call us at Travelfetish, and our expert agents will help you find the best deals and finalize your reservation quickly and securely.",
  },
  {
    question: "Are there any advantages to booking by phone?",
    answer:
      "Absolutely. When you book over the phone, you may get access to unpublished fares, personalized recommendations, group discounts, and exclusive last-minute deals not available online.",
  },
  {
    question: "What details should I have ready before calling?",
    answer:
      "To assist you faster, please keep your travel dates, destinations, number of passengers, and any airline preferences handy. Our agents will take care of the rest.",
  },
  {
    question: "Can I make changes or cancellations over the phone?",
    answer:
      "Yes. Our support team is available to help with flight modifications, cancellations, and refund processing. Just give us a call and we’ll guide you through it.",
  },
  {
    question: "Is booking over the phone secure?",
    answer:
      "Yes. Travelfetish ensures 100% secure phone transactions using encrypted systems and strict data protection protocols. Your personal and payment information is always safe with us.",
  },
  {
    question: "Do you offer 24/7 phone support?",
    answer:
      "Yes, we’re available 24/7. Whether you need to make a new reservation, change your itinerary, or handle an emergency, you can reach us anytime at Travelfetish.",
  },
  {
    question: "Can I book flights for someone else over the phone?",
    answer:
      "Definitely. You can book on behalf of someone else by providing their full name, contact details, and travel info. We'll send the e-ticket directly to their email or phone.",
  },
  {
    question: "Will I receive confirmation after booking?",
    answer:
      "Yes. Once your booking is complete, we’ll immediately send your confirmation and e-ticket via email or SMS. You can always call us for verification.",
  },
  {
    question: "What if I face issues with online booking?",
    answer:
      "If you experience any technical issues or payment errors while booking online, just call us. We’ll complete your booking manually and ensure you get the same or better fare.",
  },
  {
    question: "Why choose Travelfetish for phone bookings?",
    answer:
      "Travelfetish is trusted by thousands of travelers for quick and easy phone reservations. Our U.S.-based agents are experienced, helpful, and committed to finding you the best travel deals.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* FAQ Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 mt-[70px]">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <div className="prose max-w-none font-body text-neutral">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-primary mb-6 font-heading text-center">
                General FAQs
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex justify-between items-center text-left px-5 py-4 bg-gray-50 hover:bg-gray-100 transition duration-200"
                    >
                      <span className="font-semibold text-primary">
                        {faq.question}
                      </span>
                      <span className="text-accent">
                        {openIndex === index ? <FaMinus /> : <FaPlus />}
                      </span>
                    </button>
                    {openIndex === index && (
                      <div className="px-5 py-4 bg-white border-t border-gray-200 text-sm text-neutral-700">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Prompt */}
            <div className="mt-12 border-t pt-8 text-center text-sm text-neutral-600">
              <p>
                Still have questions?{" "}
                <a
                  href="mailto:info@Travelfetish.com"
                  className="text-accent hover:underline"
                >
                  Contact us
                </a>{" "}
                or call{" "}
                <a
                  href="tel:+1-866-750-4501"
                  className="text-accent hover:underline"
                >
                  +1-866-750-4501
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

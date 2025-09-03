"use client";
import { Phone, Plane, ChevronRight, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function IcelandFlightDeals() {
  const [expandedRow, setExpandedRow] = useState(null);

  const flightDeals = [
    {
      origin: "Boston (BOS)",
      stopover: "Reykjavík (KEF)",
      destination: "London (LHR)",
      price: "$289",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "New York (JFK)",
      stopover: "Reykjavík (KEF)",
      destination: "Amsterdam (AMS)",
      price: "$399",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "Chicago (ORD)",
      stopover: "Reykjavík (KEF)",
      destination: "Paris (CDG)",
      price: "$429",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "Seattle (SEA)",
      stopover: "Reykjavík (KEF)",
      destination: "Frankfurt (FRA)",
      price: "$439",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "Denver (DEN)",
      stopover: "Reykjavík (KEF)",
      destination: "Munich (MUC)",
      price: "$459",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "Washington (IAD)",
      stopover: "Reykjavík (KEF)",
      destination: "Dublin (DUB)",
      price: "$469",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "Minneapolis (MSP)",
      stopover: "Reykjavík (KEF)",
      destination: "Brussels (BRU)",
      price: "$489",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "Dallas (DFW)",
      stopover: "Reykjavík (KEF)",
      destination: "Zurich (ZRH)",
      price: "$499",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
  ];

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with trust badge */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center bg-[#06196b]/10 px-4 py-2 rounded-full mb-4">
            <Plane className="w-5 h-5 mr-2 text-[#06196b]" />
            <span className="font-semibold text-[#06196b] text-sm">
              ICELANDAIR OFFICIAL PARTNER
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-3">
            USA to Europe with Free Iceland Stopover
          </h2>
          <p className="text-lg text-[#00205B]/80 max-w-3xl mx-auto">
            Book with confidence - all fares include taxes and allow free 7-day
            stopovers in Reykjavík
          </p>
        </div>

        {/* Flight Deals Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-[#06196b] text-white p-4 hidden sm:grid">
            <div className="col-span-3 font-semibold text-sm uppercase tracking-wider">
              Departing From
            </div>
            <div className="col-span-3 font-semibold text-sm uppercase tracking-wider text-center">
              Stopover
            </div>
            <div className="col-span-3 font-semibold text-sm uppercase tracking-wider">
              Destination
            </div>
            <div className="col-span-3 font-semibold text-sm uppercase tracking-wider text-right">
              Starting Fare
            </div>
          </div>

          {/* Table Rows */}
          {flightDeals.map((deal, index) => (
            <div
              key={index}
              className={`border-b border-gray-100 last:border-0 ${
                expandedRow === index ? "bg-blue-50" : "hover:bg-gray-50"
              }`}
            >
              <div
                className="grid grid-cols-2 sm:grid-cols-12 p-4 cursor-pointer"
                onClick={() =>
                  setExpandedRow(expandedRow === index ? null : index)
                }
              >
                {/* Origin - Mobile responsive */}
                <div className="col-span-1 sm:col-span-3 mb-2 sm:mb-0">
                  <div className="text-xs text-gray-500 sm:hidden">From</div>
                  <div className="font-medium text-[#00205B]">
                    {deal.origin}
                  </div>
                </div>

                {/* Stopover - Mobile responsive */}
                <div className="col-span-1 sm:col-span-3 text-center mb-2 sm:mb-0">
                  <div className="text-xs text-gray-500 sm:hidden">Via</div>
                  <div className="flex items-center justify-center sm:justify-center">
                    <ChevronRight className="w-4 h-4 mr-1 text-[#06196b] hidden sm:block" />
                    <span className="text-[#00205B]">{deal.stopover}</span>
                  </div>
                </div>

                {/* Destination - Mobile responsive */}
                <div className="col-span-1 sm:col-span-3 mb-2 sm:mb-0">
                  <div className="text-xs text-gray-500 sm:hidden">To</div>
                  <div className="font-medium text-[#00205B]">
                    {deal.destination}
                  </div>
                </div>

                {/* Price - Mobile responsive */}
                <div className="col-span-1 sm:col-span-3 text-right">
                  <div className="text-xs text-gray-500 sm:hidden">Price</div>
                  <div className="flex items-center justify-end">
                    <span className="text-xl font-bold text-[#06196b] mr-2">
                      {deal.price}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 text-gray-400 transition-transform ${
                        expandedRow === index ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Expanded details with CTA */}
              {expandedRow === index && (
                <div className="px-4 pb-4 sm:px-6">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-9">
                      <div className="flex items-start">
                        <ShieldCheck className="w-5 h-5 text-[#06196b] mr-2 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{deal.details}</p>
                      </div>
                    </div>
                    <div className="md:col-span-3 flex justify-end">
                      <a
                        href="tel:+1-866-750-4501"
                        className="bg-[#06196b] hover:bg-[#0085B0] text-white font-semibold py-2 px-6 rounded-full text-sm flex items-center transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Trust and CTA Section */}
        <div className="mt-10 bg-[#F8FAFC] rounded-xl p-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <h3 className="text-xl font-semibold text-[#00205B] mb-2">
                Ready to experience Icelandair?
              </h3>
              <p className="text-gray-600">
                Speak directly with our Icelandair specialists for personalized
                service and the best deals.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <a
                href="tel:+1-866-750-4501"
                className="bg-[#00205B] hover:bg-[#001540] text-white font-bold py-3 px-8 rounded-full flex items-center transition-colors shadow-lg hover:shadow-[#00205B]/30"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call: +1-866-750-4501
              </a>
            </div>
          </div>
        </div>

        {/* Google Ads compliant disclaimer */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>
            *All fares are one-way including taxes. Limited availability. Free
            stopover applies to Iceland only. Change fees may apply after 24
            hours from booking.
          </p>
        </div>
      </div>
    </section>
  );
}

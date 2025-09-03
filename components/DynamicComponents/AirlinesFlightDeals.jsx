"use client";
import { Phone, Plane, ChevronRight, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function AirlinesFlightDeals({
  airlineName = "Icelandair",
  brandColor = "#06196b",
  flightDeals = [],
}) {
  const [expandedRow, setExpandedRow] = useState(null);

  const defaultDeals = [
    {
      origin: "Boston (BOS)",
      destination: "London (LHR)",
      price: "$289",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
    {
      origin: "New York (JFK)",
      destination: "Amsterdam (AMS)",
      price: "$399",
      details: "Includes all taxes • Free 7-day stopover • Changeable fares",
    },
  ];

  const dealsToUse = flightDeals.length > 0 ? flightDeals : defaultDeals;
  const tollFreeNumber = "+1-866-750-4501";

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center px-4 py-2 rounded-full mb-4"
            style={{ backgroundColor: brandColor + "1A" }}
          >
            <Plane className="w-5 h-5 mr-2" style={{ color: brandColor }} />
            <span
              className="font-semibold text-sm"
              style={{ color: brandColor }}
            >
              {airlineName.toUpperCase()} FLIGHT DEALS
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-3">
            {airlineName === "Icelandair"
              ? "USA to Europe with Free Iceland Stopover"
              : `Top Deals from ${airlineName}`}
          </h2>
          <p className="text-lg text-[#00205B]/80 max-w-3xl mx-auto">
            {airlineName === "Icelandair"
              ? "Book with confidence - all fares include taxes and allow free 7-day stopovers in Reykjavík"
              : "Discover affordable routes at unbeatable fares – limited-time offers available!"}
          </p>
        </div>

        {/* Flight Deals Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-gradient-to-r from-[#00205B] to-[#06196b] text-white p-4 hidden sm:grid">
            <div className="col-span-4 font-semibold text-sm uppercase tracking-wider">
              From
            </div>
            <div className="col-span-5 font-semibold text-sm uppercase tracking-wider">
              Destination
            </div>
            <div className="col-span-3 font-semibold text-sm uppercase tracking-wider text-right">
              Fare
            </div>
          </div>

          {dealsToUse.map((deal, index) => (
            <div
              key={index}
              className={`border-b border-gray-100 last:border-0 transition-all duration-200 ${
                expandedRow === index ? "bg-blue-50" : "hover:bg-gray-50"
              }`}
            >
              <div
                className="grid grid-cols-2 sm:grid-cols-12 p-4 cursor-pointer"
                onClick={() =>
                  setExpandedRow(expandedRow === index ? null : index)
                }
              >
                <div className="col-span-1 sm:col-span-4 mb-2 sm:mb-0">
                  <div className="text-xs text-gray-500 sm:hidden">From</div>
                  <div className="font-medium text-[#00205B]">
                    {deal.origin}
                  </div>
                </div>

                <div className="col-span-1 sm:col-span-5 mb-2 sm:mb-0">
                  <div className="text-xs text-gray-500 sm:hidden">To</div>
                  <div className="font-medium text-[#00205B]">
                    {deal.destination}
                  </div>
                </div>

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

              {/* Expanded Row */}
              {expandedRow === index && (
                <div className="px-4 pb-4 sm:px-6">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-9">
                      <div className="flex items-start">
                        <ShieldCheck className="w-5 h-5 text-[#06196b] mr-2 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{deal.details}</p>
                      </div>
                    </div>
                    <div className="md:col-span-3 flex justify-end">
                      <a
                        href={`tel:${tollFreeNumber}`}
                        className="text-white font-semibold py-2 px-6 rounded-full text-sm flex items-center transition-colors whitespace-nowrap"
                        style={{
                          backgroundColor: brandColor,
                          boxShadow: `${brandColor}40 0px 4px 8px`,
                        }}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Trust Box */}
        <div className="mt-10 bg-[#F8FAFC] rounded-xl p-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <h3 className="text-xl font-semibold text-[#00205B] mb-2">
                Ready to fly with {airlineName}?
              </h3>
              <p className="text-gray-600">
                Call our travel desk and get exclusive assistance on booking.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <a
                href={`tel:${tollFreeNumber}`}
                className="text-white font-bold py-3 px-8 rounded-full flex items-center transition-colors shadow-lg"
                style={{
                  backgroundColor: brandColor,
                  boxShadow: `${brandColor}50 0px 4px 8px`,
                }}
              >
                <Phone className="w-5 h-5 mr-2" />
                Call: {tollFreeNumber}
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>
            *All fares are one-way including taxes. Limited availability.{" "}
            {airlineName === "Icelandair"
              ? "Free stopover applies to Iceland only."
              : "Baggage and seat selection may be extra depending on fare class."}
          </p>
        </div>
      </div>
    </section>
  );
}

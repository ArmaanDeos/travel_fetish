"use client";

import { useState } from "react";
import { Phone, XCircle } from "lucide-react";
import Image from "next/image";

const TopFlightRoutes = ({ airlineName, airlineLogo, routes }) => {
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (flight) => {
    setSelectedFlight(flight);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedFlight(null);
  };

  const tollFreeNumber = "+1-866-750-4501";
  return (
    <section className="py-16 max-w-7xl mx-auto px-4 mt-0 md:mt-12">
      {/* Top CTA */}
      <div className="text-center mb-10">
        <div className="flex justify-center items-center gap-3 mb-4">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
            {airlineName} Flight Deals
          </h2>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover top {airlineName} routes and book your tickets instantly. For
          secure booking and assistance, call our experts now.
        </p>
      </div>

      {/* Flight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {routes.map((route, i) => (
          <div
            key={i}
            onClick={() => openModal(route)}
            className="bg-white rounded-xl p-5 border border-gray-200 shadow hover:shadow-xl cursor-pointer transition-all"
          >
            {/* Airline Info */}
            <div className="flex justify-between mb-4 items-center">
              <div className="flex items-center gap-2">
                {airlineLogo && (
                  <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-white shadow">
                    <Image
                      src={airlineLogo}
                      alt={airlineName}
                      width={32}
                      height={32}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                )}
                <span className="font-semibold text-gray-800">
                  {airlineName}
                </span>
              </div>

              <span className="inline-block bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-1 rounded">
                {route.stops === 0
                  ? "Non-stop"
                  : `${route.stops} stop${route.stops > 1 ? "s" : ""}`}
              </span>
            </div>

            {/* Route Info */}
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {route.fromCode}
                </div>
                <div className="text-xs text-gray-500">{route.fromCity}</div>
              </div>
              <div className="text-2xl font-bold text-gray-800">
                {route.toCode}
              </div>
            </div>

            {/* Dates & Price */}
            <div className="flex justify-between pt-4 border-t border-gray-200 mt-4">
              <div>
                <div className="text-xs text-gray-400">Departure</div>
                <div className="font-medium text-gray-800">
                  {route.date.split(" - ")[0]}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-400">Return</div>
                <div className="font-medium text-gray-800">
                  {route.date.split(" - ")[1]}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">Price</div>
                <div className="text-xl font-bold text-green-600">
                  {route.price}
                </div>
              </div>
            </div>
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
              className="text-white font-bold py-3 px-8 rounded-full flex items-center transition-colors shadow-lg bg-[#06196b]"
              style={{
                boxShadow: `#06196b/50 0px 4px 8px`,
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

      {/* Modal */}
      {isModalOpen && selectedFlight && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full border border-gray-200 shadow-lg">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {airlineName} Flight Details
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-700"
                >
                  <XCircle size={24} />
                </button>
              </div>

              {/* Flight Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-gray-800">
                    Flight {selectedFlight.flightNumber}
                  </span>
                  <span className="bg-yellow-400 text-gray-900 text-sm font-bold px-3 py-1 rounded">
                    {selectedFlight.stops === 0
                      ? "Non-stop"
                      : `${selectedFlight.stops} stop${
                          selectedFlight.stops > 1 ? "s" : ""
                        }`}
                  </span>
                </div>

                <div className="flex justify-between items-center py-4">
                  <div>
                    <div className="text-3xl font-bold text-gray-900">
                      {selectedFlight.fromCode}
                    </div>
                    <div className="text-gray-500">
                      {selectedFlight.fromCity}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-800">
                    {selectedFlight.toCode}
                  </div>
                  <div className="text-gray-500">{selectedFlight.toCity}</div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm pt-4 border-t border-gray-200">
                  <div>
                    <span className="text-gray-500">Departure:</span>{" "}
                    {selectedFlight.date.split(" - ")[0]}
                  </div>
                  <div>
                    <span className="text-gray-500">Return:</span>{" "}
                    {selectedFlight.date.split(" - ")[1]}
                  </div>
                  <div>
                    <span className="text-gray-500">Baggage:</span>{" "}
                    {selectedFlight.baggage}
                  </div>
                  <div>
                    <span className="text-gray-500">Flight #:</span>{" "}
                    {selectedFlight.flightNumber}
                  </div>
                </div>
              </div>

              {/* Modal CTA */}
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {selectedFlight.price}
                </div>
                <p className="text-gray-600 mb-6">
                  For booking and fare details, call our flight experts.
                </p>
                <a
                  href="tel:+1-866-750-4501"
                  className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-lg inline-flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  Call +1-866-750-4501
                </a>
              </div>

              <p className="text-xs text-gray-500 mt-6 text-center">
                This website does not process bookings or collect payment. Calls
                are redirected to our booking team for assistance.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TopFlightRoutes;

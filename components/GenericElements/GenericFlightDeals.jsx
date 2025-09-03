"use client";

import { useState } from "react";
import { PhoneCall, X } from "lucide-react";

const domesticDeals = [
  { from: "New York", to: "Los Angeles", price: "$120" },
  { from: "Chicago", to: "Miami", price: "$98" },
  { from: "Dallas", to: "Seattle", price: "$115" },
];

const internationalDeals = [
  { from: "San Francisco", to: "London", price: "$450" },
  { from: "Boston", to: "Paris", price: "$420" },
  { from: "New York", to: "Dubai", price: "$580" },
];

export default function GenericFlightDeals() {
  const [selectedDeal, setSelectedDeal] = useState(null);

  const closeModal = () => setSelectedDeal(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-center text-primary mb-12">
        Explore Popular Flight Routes
      </h1>

      {/* Domestic Deals */}
      <h2 className="text-2xl font-semibold text-primary mb-4">
        Domestic USA Routes
      </h2>
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {domesticDeals.map((deal, i) => (
          <div
            key={i}
            onClick={() => setSelectedDeal(deal)}
            className="border rounded-lg p-4 hover:shadow-lg cursor-pointer transition"
          >
            <p className="text-lg font-semibold">
              {deal.from} → {deal.to}
            </p>
            <p className="text-accent font-bold">{deal.price}</p>
            <p className="text-sm mt-2 text-gray-500">
              All bookings are made via phone.
            </p>
          </div>
        ))}
      </div>

      {/* International Deals */}
      <h2 className="text-2xl font-semibold text-primary mb-4">
        International Routes
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {internationalDeals.map((deal, i) => (
          <div
            key={i}
            onClick={() => setSelectedDeal(deal)}
            className="border rounded-lg p-4 hover:shadow-lg cursor-pointer transition"
          >
            <p className="text-lg font-semibold">
              {deal.from} → {deal.to}
            </p>
            <p className="text-accent font-bold">{deal.price}</p>
            <p className="text-sm mt-2 text-gray-500">
              All bookings are made via phone.
            </p>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedDeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg relative">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold text-primary mb-4">
              {selectedDeal.from} → {selectedDeal.to}
            </h2>

            <p className="text-lg mb-4">
              Fare:{" "}
              <span className="text-accent font-semibold">
                {selectedDeal.price}
              </span>
            </p>

            <p className="text-sm mb-6 text-gray-600">
              To book this fare, please call us:
            </p>

            <a
              href="tel:+1-877-359-1307"
              className="w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-3 rounded hover:bg-primary/90 transition"
            >
              <PhoneCall size={18} /> Call Now: +1‑877‑359‑1307
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

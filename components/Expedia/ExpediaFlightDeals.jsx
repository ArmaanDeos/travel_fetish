"use client";
import { useState } from "react";
import { PlaneTakeoff, X, Phone, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ExpediaFlightDeals = () => {
  const [selectedDeal, setSelectedDeal] = useState(null);

  const topUSARoutes = [
    {
      id: 1,
      from: "JFK",
      fromCity: "New York",
      to: "MIA",
      toCity: "Miami",
      price: "$120",
      duration: "3h 00m",
      airline: "American Airlines",
      departure: "Daily",
      baggage: "1 free carry-on",
      dealEnds: "Ends this week",
      dates: "Sep - Nov 2025",
      discount: "20% OFF",
    },
    {
      id: 2,
      from: "LAX",
      fromCity: "Los Angeles",
      to: "LAS",
      toCity: "Las Vegas",
      price: "$85",
      duration: "1h 10m",
      airline: "Delta",
      departure: "Every 2 hours",
      baggage: "1 free carry-on",
      dealEnds: "Limited seats",
      dates: "Sep - Dec 2025",
      discount: "30% OFF",
    },
    {
      id: 3,
      from: "ORD",
      fromCity: "Chicago",
      to: "MCO",
      toCity: "Orlando",
      price: "$140",
      duration: "2h 40m",
      airline: "United",
      departure: "4x daily",
      baggage: "1 free checked bag",
      dealEnds: "Special offer",
      dates: "Sep - Nov 2025",
      discount: "25% OFF",
    },
    {
      id: 4,
      from: "DFW",
      fromCity: "Dallas",
      to: "NYC",
      toCity: "New York",
      price: "$155",
      duration: "3h 15m",
      airline: "American Airlines",
      departure: "6x daily",
      baggage: "1 free carry-on",
      dealEnds: "Ends tomorrow",
      dates: "Sep - Dec 2025",
      discount: "35% OFF",
    },
    {
      id: 5,
      from: "SEA",
      fromCity: "Seattle",
      to: "SFO",
      toCity: "San Francisco",
      price: "$99",
      duration: "2h 20m",
      airline: "Alaska Airlines",
      departure: "7x daily",
      baggage: "1 free checked bag",
      dealEnds: "Special offer",
      dates: "Sep - Dec 2025",
      discount: "40% OFF",
    },
    {
      id: 6,
      from: "BOS",
      fromCity: "Boston",
      to: "DCA",
      toCity: "Washington DC",
      price: "$95",
      duration: "1h 30m",
      airline: "JetBlue",
      departure: "5x daily",
      baggage: "1 free carry-on",
      dealEnds: "Limited offer",
      dates: "Sep - Nov 2025",
      discount: "15% OFF",
    },
  ];

  const resetModal = () => {
    setSelectedDeal(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 ">
      {/* Expedia Header */}
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-blue-900"
        >
          Top USA Flight Deals
        </motion.h2>
        <p className="text-slate-600 mt-2">
          Book with confidence – trusted by millions of Expedia travelers
        </p>
      </div>

      {/* Flight Cards */}
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topUSARoutes.map((route) => (
          <motion.div
            key={route.id}
            className="group relative bg-white rounded-xl shadow-md border border-slate-200 cursor-pointer transition hover:shadow-lg"
            onClick={() => setSelectedDeal(route)}
          >
            {/* Discount Badge */}
            {route.discount && (
              <div className="absolute top-0 right-0 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl">
                {route.discount}
              </div>
            )}

            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase">
                    {route.fromCity}
                  </p>
                  <p className="font-bold text-xl text-blue-900">
                    {route.from}
                  </p>
                </div>
                <PlaneTakeoff className="w-6 h-6 text-blue-600" />
                <div className="text-right">
                  <p className="text-xs text-slate-500 uppercase">
                    {route.toCity}
                  </p>
                  <p className="font-bold text-xl text-blue-900">{route.to}</p>
                </div>
              </div>

              {/* Details */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-slate-500">Duration</span>
                <span className="text-sm font-medium">{route.duration}</span>
              </div>

              <div className="flex justify-between items-center">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                <span className="text-xs text-slate-600">4.7</span>
                <p className="ml-auto text-lg font-bold text-blue-700">
                  {route.price}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Flight Modal */}
      <AnimatePresence>
        {selectedDeal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6"
            >
              <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h3 className="text-xl font-bold text-blue-900">
                  Flight Details
                </h3>
                <button
                  onClick={resetModal}
                  className="text-slate-500 hover:text-slate-800"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-sm text-slate-500">{selectedDeal.airline}</p>
                <div className="flex justify-between items-center mt-2">
                  <div>
                    <p className="text-xs text-slate-500 uppercase">
                      {selectedDeal.fromCity}
                    </p>
                    <p className="font-bold text-3xl">{selectedDeal.from}</p>
                  </div>
                  <PlaneTakeoff className="w-8 h-8 text-blue-600" />
                  <div className="text-right">
                    <p className="text-xs text-slate-500 uppercase">
                      {selectedDeal.toCity}
                    </p>
                    <p className="font-bold text-3xl">{selectedDeal.to}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-100 p-3 rounded-md">
                  <p className="text-xs text-slate-500">Duration</p>
                  <p className="font-medium">{selectedDeal.duration}</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-md">
                  <p className="text-xs text-slate-500">Travel Dates</p>
                  <p className="font-medium">{selectedDeal.dates}</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-md">
                  <p className="text-xs text-slate-500">Departures</p>
                  <p className="font-medium">{selectedDeal.departure}</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-md">
                  <p className="text-xs text-slate-500">Baggage</p>
                  <p className="font-medium">{selectedDeal.baggage}</p>
                </div>
              </div>

              {/* Price */}
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                <p className="text-xs text-blue-600">Total Price</p>
                <p className="text-2xl font-bold text-blue-900">
                  {selectedDeal.price}
                </p>
                <p className="text-xs text-slate-500">
                  per person, taxes included
                </p>
              </div>

              {/* CTA */}
              <a
                href="tel:+1-866-750-4501"
                className="w-full py-3 px-5 rounded-lg font-bold flex items-center justify-center gap-2 bg-yellow-500 text-blue-900 hover:bg-yellow-400"
              >
                <Phone className="w-5 h-5" />
                Call Expedia to Book Now
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExpediaFlightDeals;

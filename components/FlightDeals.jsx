"use client";
import React, { useState } from "react";
import {
  Phone,
  Plane,
  ShieldCheck,
  Star,
  Luggage,
  ChevronDown,
  BadgeCheck,
  PhoneCall,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const flightDeals = [
  {
    id: 1,
    airlineName: "JetBlue Airways",
    airlineColor: "bg-blue-600",
    departureTime: "09:20",
    departureCity: "Boston (BOS)",
    departureDate: "Mon, Jul 22",
    duration: "3h 45m",
    arrivalTime: "13:05",
    arrivalCity: "Miami (MIA)",
    arrivalDate: "Mon, Jul 22",
    price: 179,
    originalPrice: 249,
    currency: "USD",
    cabinClass: "Economy",
    stops: "Non-stop",
    rating: 4.5,
    reviews: 981,
    baggage: "1 carry-on included",
    cancellation: "Free cancellation within 24 hrs",
    exclusiveDeal: true,
    phoneNumber: "+1-866-750-4501",
    dealTag: "Hot Deal",
  },
  {
    id: 2,
    airlineName: "Southwest Airlines",
    airlineColor: "bg-yellow-500",
    departureTime: "14:00",
    departureCity: "Dallas (DAL)",
    departureDate: "Thu, Aug 15",
    duration: "2h 50m",
    arrivalTime: "16:50",
    arrivalCity: "Denver (DEN)",
    arrivalDate: "Thu, Aug 15",
    price: 129,
    originalPrice: 199,
    currency: "USD",
    cabinClass: "Economy",
    stops: "Non-stop",
    rating: 4.4,
    reviews: 1240,
    baggage: "2 free checked bags",
    cancellation: "No change fees",
    exclusiveDeal: false,
    phoneNumber: "+1-866-750-4501",
    dealTag: "No Change Fees",
  },
  {
    id: 3,
    airlineName: "Frontier Airlines",
    airlineColor: "bg-purple-600",
    departureTime: "06:10",
    departureCity: "Orlando (MCO)",
    departureDate: "Sat, Sep 07",
    duration: "4h 10m",
    arrivalTime: "10:20",
    arrivalCity: "Las Vegas (LAS)",
    arrivalDate: "Sat, Sep 07",
    price: 89,
    originalPrice: 159,
    currency: "USD",
    cabinClass: "Economy",
    stops: "Non-stop",
    rating: 3.9,
    reviews: 875,
    baggage: "Fees apply",
    cancellation: "Non-refundable",
    exclusiveDeal: true,
    phoneNumber: "+1-866-750-4501",
    dealTag: "Budget Saver",
  },
  {
    id: 4,
    airlineName: "Alaska Airlines",
    airlineColor: "bg-blue-800",
    departureTime: "11:30",
    departureCity: "Seattle (SEA)",
    departureDate: "Fri, Sep 20",
    duration: "5h 25m",
    arrivalTime: "16:55",
    arrivalCity: "Chicago (ORD)",
    arrivalDate: "Fri, Sep 20",
    price: 239,
    originalPrice: 319,
    currency: "USD",
    cabinClass: "Main Cabin",
    stops: "Non-stop",
    rating: 4.6,
    reviews: 1542,
    baggage: "1 checked bag included",
    cancellation: "Free cancellation",
    exclusiveDeal: false,
    phoneNumber: "+1-866-750-4501",
    dealTag: "Fall Fare",
  },
  {
    id: 5,
    airlineName: "TAP Portugal",
    airlineColor: "bg-red-600",
    departureTime: "18:45",
    departureCity: "Newark (EWR)",
    departureDate: "Tue, Oct 01",
    duration: "6h 50m",
    arrivalTime: "07:35",
    arrivalCity: "Lisbon (LIS)",
    arrivalDate: "Wed, Oct 02",
    price: 599,
    originalPrice: 799,
    currency: "USD",
    cabinClass: "Economy",
    stops: "Non-stop",
    rating: 4.2,
    reviews: 1189,
    baggage: "1 checked + 1 carry-on",
    cancellation: "Changeable with fee",
    exclusiveDeal: true,
    phoneNumber: "+1-866-750-4501",
    dealTag: "European Escape",
  },
  {
    id: 6,
    airlineName: "Delta Airlines",
    airlineColor: "bg-red-500",
    departureTime: "21:10",
    departureCity: "Atlanta (ATL)",
    departureDate: "Wed, Oct 09",
    duration: "8h 45m",
    arrivalTime: "07:55",
    arrivalCity: "Amsterdam (AMS)",
    arrivalDate: "Thu, Oct 10",
    price: 749,
    originalPrice: 920,
    currency: "USD",
    cabinClass: "Comfort+",
    stops: "Non-stop",
    rating: 4.8,
    reviews: 2675,
    baggage: "2 checked bags",
    cancellation: "Free 24hr cancellation",
    exclusiveDeal: true,
    phoneNumber: "+1-866-750-4501",
    dealTag: "Top Pick",
  },
];

export default function FlightDealsTable() {
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleBook = (flight) => {
    setSelectedFlight(flight);
    setIsOpen(true);
  };

  const calculateSavings = (price, original) => {
    return Math.round(((original - price) / original) * 100);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 mb-10 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center bg-white/20 px-4 py-2 rounded-full mb-6">
            <BadgeCheck className="text-yellow-300 mr-2" />
            <span className="text-sm font-medium">
              Trusted by 300K+ travelers
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-4 leading-tight">
            Best Flight Deals Available Now
          </h1>
          <p className="text-lg mb-6">
            Compare and book exclusive flight deals with our travel experts
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+1-866-750-4501"
              className="flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all"
            >
              <Phone size={20} />
              <div>
                <div className="text-xs">Call Now</div>
                <div className="text-lg">+1-866-750-4501</div>
              </div>
            </a>
            <div className="flex items-center gap-3 text-blue-100">
              <ShieldCheck className="text-blue-200" />
              <span>Best Price Guarantee</span>
            </div>
          </div>
        </div>
        <Plane className="absolute right-10 top-1/2 -translate-y-1/2 opacity-20 w-60 h-60" />
      </div>

      {/* Flight Deals Table */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Current Flight Deals
        </h2>

        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Airline
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Departure
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Arrival
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Duration
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Price
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Baggage
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {flightDeals.map((flight) => (
                <tr key={flight.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div
                        className={`flex-shrink-0 h-8 w-8 rounded-full ${flight.airlineColor}`}
                      ></div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {flight.airlineName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {flight.cabinClass}
                        </div>
                        {flight.exclusiveDeal && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            {flight.dealTag}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {flight.departureTime}
                    </div>
                    <div className="text-sm text-gray-500">
                      {flight.departureCity}
                    </div>
                    <div className="text-sm text-gray-400">
                      {flight.departureDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {flight.arrivalTime}
                    </div>
                    <div className="text-sm text-gray-500">
                      {flight.arrivalCity}
                    </div>
                    <div className="text-sm text-gray-400">
                      {flight.arrivalDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {flight.duration}
                    </div>
                    <div className="text-xs text-blue-800 bg-blue-100 px-2 py-0.5 rounded-full inline-block">
                      {flight.stops}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-lg font-bold text-green-600">
                      ${flight.price}
                    </div>
                    <div className="text-sm text-gray-500 line-through">
                      ${flight.originalPrice}
                    </div>
                    <div className="text-xs text-green-600">
                      Save{" "}
                      {calculateSavings(flight.price, flight.originalPrice)}%
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Luggage className="flex-shrink-0 mr-1.5 h-4 w-4 text-blue-500" />
                      {flight.baggage}
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <ShieldCheck className="flex-shrink-0 mr-1.5 h-4 w-4 text-blue-500" />
                      {flight.cancellation}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleBook(flight)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
                    >
                      <PhoneCall size={16} />
                      Call to Book
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Call to Action Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 mb-10 text-white flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center mb-4 md:mb-0">
          <div className="bg-white/20 p-3 rounded-full mr-4">
            <Phone size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Call for Exclusive Rates</h3>
            <p className="text-blue-200">
              Save up to 15% more when you book by phone
            </p>
          </div>
        </div>
        <a
          href="tel:+1-866-750-4501"
          className="flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all"
        >
          <Phone size={20} />
          <div>
            <div className="text-xs">Call Now</div>
            <div className="text-lg">+1-866-750-4501</div>
          </div>
        </a>
      </div>

      {/* Booking Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-lg rounded-lg bg-white p-6">
          <DialogHeader>
            <DialogTitle className="text-xl">Complete Your Booking</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div
                className={`${selectedFlight?.airlineColor} p-3 rounded-md mb-4 text-white`}
              >
                <h3 className="font-bold">{selectedFlight?.airlineName}</h3>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-bold">
                    {selectedFlight?.departureTime}
                  </div>
                  <div className="text-sm">{selectedFlight?.departureCity}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500">
                    {selectedFlight?.duration}
                  </div>
                  <div className="border-t border-gray-300 w-16 mx-auto my-1"></div>
                  <div className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                    {selectedFlight?.stops}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold">
                    {selectedFlight?.arrivalTime}
                  </div>
                  <div className="text-sm">{selectedFlight?.arrivalCity}</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <a
                href={`tel:${selectedFlight?.phoneNumber}`}
                className="flex items-center justify-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all"
              >
                <Phone size={20} />
                <div>
                  <div className="text-xs">Call Now</div>
                  <div className="text-lg">{selectedFlight?.phoneNumber}</div>
                </div>
              </a>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Total Price:</span>
                <span className="text-2xl font-bold text-blue-600">
                  ${selectedFlight?.price}
                </span>
              </div>
              <div className="text-sm text-green-600">
                You save $
                {selectedFlight?.originalPrice - selectedFlight?.price} (
                {calculateSavings(
                  selectedFlight?.price,
                  selectedFlight?.originalPrice
                )}
                %)
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle,
  FaPhoneAlt,
  FaPlane,
  FaShieldAlt,
  FaStar,
  FaPercentage,
  FaHeadset,
  FaMoneyBillWave,
  FaExchangeAlt,
  FaClock,
  FaInfoCircle,
} from "react-icons/fa";
import {
  Phone,
  ArrowRight,
  X,
  Loader2,
  Check,
  AlertCircle,
} from "lucide-react";

const domesticRoutes = [
  {
    id: 1,
    from: "New York (JFK)",
    to: "Los Angeles (LAX)",
    price: "$199",
    deal: "Save 30%",
    airline: "Delta Airlines",
    duration: "6h 15m",
    stops: "Non-stop",
  },
  {
    id: 2,
    from: "Chicago (ORD)",
    to: "Miami (MIA)",
    price: "$149",
    deal: "Limited seats",
    airline: "American Airlines",
    duration: "3h 10m",
    stops: "Non-stop",
  },
  {
    id: 3,
    from: "Dallas (DFW)",
    to: "San Francisco (SFO)",
    price: "$179",
    deal: "Weekend special",
    airline: "United Airlines",
    duration: "3h 45m",
    stops: "Non-stop",
  },
  {
    id: 4,
    from: "Seattle (SEA)",
    to: "Las Vegas (LAS)",
    price: "$109",
    deal: "Flash sale",
    airline: "Southwest",
    duration: "2h 30m",
    stops: "Non-stop",
  },
  {
    id: 5,
    from: "Atlanta (ATL)",
    to: "Boston (BOS)",
    price: "$139",
    deal: "Early bird",
    airline: "JetBlue",
    duration: "2h 55m",
    stops: "Non-stop",
  },
  {
    id: 6,
    from: "Denver (DEN)",
    to: "Orlando (MCO)",
    price: "$129",
    deal: "Last minute",
    airline: "Spirit",
    duration: "3h 40m",
    stops: "Non-stop",
  },
];

const internationalRoutes = [
  {
    id: 7,
    from: "New York (JFK)",
    to: "London (LHR)",
    price: "$499",
    deal: "Business class deals",
    airline: "British Airways",
    duration: "7h 15m",
    stops: "Non-stop",
  },
  {
    id: 8,
    from: "Los Angeles (LAX)",
    to: "Tokyo (HND)",
    price: "$699",
    deal: "Direct flights",
    airline: "Japan Airlines",
    duration: "11h 30m",
    stops: "Non-stop",
  },
  {
    id: 9,
    from: "Chicago (ORD)",
    to: "Paris (CDG)",
    price: "$599",
    deal: "Spring special",
    airline: "Air France",
    duration: "8h 10m",
    stops: "Non-stop",
  },
  {
    id: 10,
    from: "Miami (MIA)",
    to: "Dubai (DXB)",
    price: "$749",
    deal: "Luxury packages",
    airline: "Emirates",
    duration: "14h 25m",
    stops: "Non-stop",
  },
  {
    id: 11,
    from: "Houston (IAH)",
    to: "Delhi (DEL)",
    price: "$799",
    deal: "Premium economy",
    airline: "Air India",
    duration: "16h 40m",
    stops: "1 stop",
  },
  {
    id: 12,
    from: "San Francisco (SFO)",
    to: "Sydney (SYD)",
    price: "$899",
    deal: "Stopover included",
    airline: "Qantas",
    duration: "15h 20m",
    stops: "1 stop",
  },
];

const RouteCard = ({ route, onBook }) => (
  <motion.div className="bg-white rounded-none shadow-sm overflow-hidden hover:border-accent  transition-all border border-gray-100">
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            {route.from} → {route.to}
          </h3>
          <p className="text-sm text-gray-500">{route.airline}</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-accent">{route.price}</span>
          <p className="text-xs text-gray-500">One-way</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {route.duration}
          </span>
          <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded">
            {route.stops}
          </span>
        </div>
        <span className="text-xs font-medium bg-amber-100 text-amber-800 px-2 py-1 rounded">
          {route.deal}
        </span>
      </div>

      <button
        onClick={() => onBook(route)}
        className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-success text-white font-semibold py-3 px-4 rounded-lg transition-colors cursor-pointer"
      >
        <Phone size={16} />
        Book This Flight
      </button>
    </div>
  </motion.div>
);

const BookingModal = ({ route, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    passengers: 1,
    travelDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2); // Show loading

    // Simulate API call
    setTimeout(() => {
      // Randomly show success or error for demo
      Math.random() > 0.3 ? setStep(3) : setStep(4);
    }, 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-[999999] flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-gray-900">
              {step === 1 && `Book ${route.from} to ${route.to}`}
              {step === 2 && "Finding Best Flights"}
              {step === 3 && "Booking Request Received!"}
              {step === 4 && "Flight Availability Issue"}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          {step === 1 && (
            <>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <p className="font-medium text-gray-900">
                      {route.from} to {route.to}
                    </p>
                    <p className="text-sm text-gray-600">{route.airline}</p>
                  </div>
                  <span className="text-xl font-bold text-accent">
                    {route.price}
                  </span>
                </div>
                <div className="flex items-center text-sm text-amber-600">
                  <FaStar className="mr-2" />
                  <span>{route.deal}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <a
                  href="tel:+1-877-359-1307"
                  className="flex-1 flex items-center justify-center gap-2 bg-accent  text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  <Phone size={18} />
                  Call to Book Now
                </a>
                <button
                  onClick={() => (window.location.href = "tel:+1-877-359-1307")}
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-success text-success hover:bg-blue-50 font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  <ArrowRight size={18} />
                  Quick Booking
                </button>
              </div>

              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink mx-4 text-gray-500">OR</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none text-gray-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none text-gray-900"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Travel Date
                      </label>
                      <input
                        type="date"
                        name="travelDate"
                        value={formData.travelDate}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Passengers
                      </label>
                      <select
                        name="passengers"
                        value={formData.passengers}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none text-gray-900"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Request Flight Options
                </button>
              </form>
            </>
          )}

          {step === 2 && (
            <div className="py-12 text-center">
              <Loader2 className="w-12 h-12 text-accent animate-spin mx-auto mb-6" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Searching for the Best Flights
              </h4>
              <p className="text-gray-600 mb-6">
                We're checking multiple airlines to find you the best deals...
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  For immediate assistance, call our flight specialists:
                </p>
                <a
                  href="tel:+1-877-359-1307"
                  className="inline-flex items-center justify-center mt-2 text-accent font-semibold"
                >
                  <Phone className="mr-2" size={16} />
                  +1-877-359-1307
                </a>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="py-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Request Received!
              </h4>
              <p className="text-gray-600 mb-6">
                Our travel specialist will contact you shortly with the best
                flight options.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="font-medium text-gray-900 mb-2">
                  Want to book immediately?
                </p>
                <a
                  href="tel:+1-877-359-1307"
                  className="inline-flex items-center justify-center bg-accent hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  <Phone className="mr-2" size={18} />
                  Call Now: +1-877-359-1307
                </a>
              </div>
              <button
                onClick={onClose}
                className="text-accent font-medium hover:text-blue-800"
              >
                Close Window
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="py-8 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                High Demand on This Route
              </h4>
              <p className="text-gray-600 mb-6">
                The flights for your selected dates are filling fast. Please
                call our agents for real-time availability.
              </p>
              <div className="space-y-4">
                <a
                  href="tel:+1-877-359-1307"
                  className="inline-flex items-center justify-center w-full bg-accent hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  <Phone className="mr-2" size={18} />
                  Call for Instant Booking
                </a>
                <button
                  onClick={() => setStep(1)}
                  className="inline-flex items-center justify-center w-full border-2 border-accent text-accent hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Try Different Dates
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const TrustBadge = ({ icon, text, color }) => (
  <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-lg shadow-sm border border-gray-100">
    <div className={`text-${color} text-xl`}>{icon}</div>
    <span className="text-gray-700 font-medium">{text}</span>
  </div>
);

export default function PremiumFlightBooking() {
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // Simulate loading flights
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Randomly show error for demo
      if (Math.random() > 0.7) {
        setError(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="bg-gray-50 py-20 px-4 min-h-screen flex items-center"
      id="deals"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="hidden md:flex flex-wrap justify-center gap-4 mb-8">
            <TrustBadge
              icon={<FaShieldAlt />}
              text="Secure Booking"
              color="green-500"
            />
            <TrustBadge
              icon={<FaStar />}
              text="24/7 Support"
              color="amber-500"
            />
            <TrustBadge
              icon={<FaPercentage />}
              text="Best Price Guarantee"
              color="blue-500"
            />
            <TrustBadge
              icon={<FaMoneyBillWave />}
              text="No Hidden Fees"
              color="emerald-500"
            />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Find & Book Your Perfect Flight
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Compare thousands of flights and save up to 60% on your next trip
            with our exclusive deals
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-12 h-12 text-accent animate-spin" />
          </div>
        ) : error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white p-8 rounded-xl text-center max-w-2xl mx-auto shadow-lg border border-gray-200"
          >
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Unable to Load Flight Deals
            </h3>
            <p className="text-gray-600 mb-6">
              We're experiencing high demand. Please call our agents for
              real-time flight availability and exclusive deals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:+1-877-359-1307"
                className="flex items-center justify-center gap-3 bg-accent hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg transition"
              >
                <Phone size={18} /> +1-877-359-1307
              </a>
              <button
                onClick={() => {
                  setIsLoading(true);
                  setError(false);
                  setTimeout(() => setIsLoading(false), 1500);
                }}
                className="flex items-center justify-center gap-3 border-2 border-accent text-accent hover:bg-blue-50 px-6 py-3 rounded-full transition"
              >
                Try Again
              </button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Domestic Routes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-16"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-semibold text-gray-900">
                  Popular Domestic Flights
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FaClock className="text-blue-500" />
                  <span>Updated just now</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {domesticRoutes.map((route) => (
                  <RouteCard
                    key={route.id}
                    route={route}
                    onBook={setSelectedRoute}
                  />
                ))}
              </div>
            </motion.div>

            {/* International Routes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-16"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-semibold text-gray-900">
                  Top International Routes
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FaInfoCircle className="text-blue-500" />
                  <span>Prices include all taxes</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {internationalRoutes.map((route) => (
                  <RouteCard
                    key={route.id}
                    route={route}
                    onBook={setSelectedRoute}
                  />
                ))}
              </div>
            </motion.div>

            {/* Features Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-none p-8 mb-16 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Why Book With Us?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaExchangeAlt className="text-accent text-2xl" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Flexible Changes
                  </h4>
                  <p className="text-gray-600">
                    Free changes on most fares with no hidden fees
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaShieldAlt className="text-green-600 text-2xl" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Secure Booking
                  </h4>
                  <p className="text-gray-600">
                    Your information is protected with 256-bit encryption
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaHeadset className="text-amber-600 text-2xl" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">24/7 Support</h4>
                  <p className="text-gray-600">
                    Real human support anytime you need it
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaPercentage className="text-purple-600 text-2xl" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Best Price</h4>
                  <p className="text-gray-600">
                    We'll match or beat any competitor's price
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedRoute && (
          <BookingModal
            route={selectedRoute}
            onClose={() => setSelectedRoute(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

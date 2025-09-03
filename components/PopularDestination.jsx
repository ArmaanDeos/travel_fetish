"use client";
import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  X,
  Phone,
  CheckCircle,
  User,
  Mail,
  Calendar,
  Users,
} from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Santiago",
    country: "Chile",
    image: "/images/1.jpg",
    price: "$650",
    rating: 4.8,
    description:
      "Explore historic landmarks and modern attractions in this vibrant capital city.",
    bestTime: "April - September",
    deals: "Free museum entries with tourist pass",
  },
  {
    id: 2,
    name: "Santo Domingo",
    country: "Dominican Republic",
    image: "/images/2.jpg",
    price: "$720",
    rating: 4.9,
    description:
      "Historic city with rich culture, colonial charm, and beachside beauty.",
    bestTime: "April - June, October - November",
    deals: "Free entry to museums on first Sundays",
  },
  {
    id: 3,
    name: "Punta Cana",
    country: "Dominican Republic",
    image: "/images/3.jpg",
    price: "$580",
    rating: 4.7,
    description:
      "Turquoise waters and white sand beaches in this tropical paradise.",
    bestTime: "December - April",
    deals: "All-inclusive resort packages available",
  },
  {
    id: 4,
    name: "San Francisco",
    country: "United States",
    image: "/images/4.jpg",
    price: "$950",
    rating: 4.9,
    description:
      "Iconic bridges, tech innovation, and diverse culture on the US West Coast.",
    bestTime: "March - May, September - November",
    deals: "Cable car day passes and museum bundles",
  },
  {
    id: 5,
    name: "Los Angeles",
    country: "United States",
    image: "/images/5.jpg",
    price: "$490",
    rating: 4.6,
    description:
      "City of stars with beaches, entertainment, and vibrant nightlife.",
    bestTime: "November - April",
    deals: "Free Hollywood walking tours",
  },
  {
    id: 6,
    name: "Cancun",
    country: "Mexico",
    image: "/images/6.jpg",
    price: "$490",
    rating: 4.6,
    description:
      "Beachfront escape with Mayan ruins and coral reefs to explore.",
    bestTime: "November - April",
    deals: "Free airport transfers with select resorts",
  },
];

export default function PopularDestinations() {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelers: "1",
    dates: "",
    notes: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setFormSubmitted(true);
    }, 1500);
  };

  const resetModal = () => {
    setSelectedDestination(null);
    setFormSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      travelers: "1",
      dates: "",
      notes: "",
    });
  };

  return (
    <section className="py-16 bg-[#f6f8ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Popular Destinations
          </h2>
          <a
            href="#"
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2 transition-colors"
          >
            <span className="font-medium">View All</span>{" "}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((item, idx) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer transition-all duration-300 hover:shadow-xl border-4 border-white h-[320px]"
              onClick={() => setSelectedDestination(item)}
            >
              <Image
                src={item.image}
                alt={`${item.name}, ${item.country}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={idx === 0}
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

              <div className="absolute inset-0 p-6 flex flex-col justify-start z-10">
                <div className="transform transition-all duration-300 group-hover:-translate-y-2">
                  <h3 className="text-xl font-bold text-white">
                    {item.name}, {item.country}
                  </h3>
                </div>

                <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center mr-3">
                      <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                      <span className="text-white ml-1 text-sm">
                        {item.rating}
                      </span>
                    </div>
                    <span className="text-white text-2xl font-bold">
                      {item.price}
                    </span>
                    <span className="text-white text-sm">
                      <em>*</em>Starting From
                    </span>
                  </div>
                  <button className="flex items-center text-white text-xl font-normal cursor-pointer mt-2">
                    Explore{" "}
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Destination Modal */}
        {selectedDestination && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
            <div className="rounded-2xl w-full max-w-6xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <div className="h-64 w-full overflow-hidden">
                  <Image
                    src={selectedDestination.image}
                    alt={`${selectedDestination.name}, ${selectedDestination.country}`}
                    width={800}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={resetModal}
                    className="absolute top-4 right-4 bg-white hover:bg-gray-100 rounded-full p-2 text-gray-800 shadow-md transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-3xl font-bold text-white">
                    {selectedDestination.name}, {selectedDestination.country}
                  </h3>
                  <div className="flex items-center mt-2">
                    <div className="flex items-center mr-4">
                      <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                      <span className="text-white ml-1">
                        {selectedDestination.rating}
                      </span>
                    </div>
                    <span className="text-white">
                      From {selectedDestination.price}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {!formSubmitted ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Destination details */}
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-4">
                        Destination Highlights
                      </h4>
                      <p className="text-gray-600 mb-6">
                        {selectedDestination.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 rounded-xl bg-blue-50">
                          <h5 className="text-xs uppercase tracking-wider text-blue-600 font-semibold mb-1">
                            Best Time to Visit
                          </h5>
                          <p className="font-medium">
                            {selectedDestination.bestTime}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-amber-50">
                          <h5 className="text-xs uppercase tracking-wider text-amber-600 font-semibold mb-1">
                            Special Offers
                          </h5>
                          <p className="font-medium">
                            {selectedDestination.deals}
                          </p>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-5 rounded-xl">
                        <h5 className="font-bold text-gray-900 mb-3">
                          What's Included
                        </h5>
                        <ul className="space-y-2">
                          {[
                            "Flight booking assistance",
                            "Hotel recommendations",
                            "24/7 customer support",
                            "Travel insurance options",
                            "Local experience suggestions",
                          ].map((item, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span className="text-gray-700">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Form section */}
                    <div>
                      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 rounded-xl mb-6">
                        <h4 className="text-xl font-bold text-white mb-2">
                          Personalize Your Trip
                        </h4>
                        <p className="text-blue-100">
                          Get a custom quote tailored to your preferences
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-4">
                          {/* Name */}
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-500">
                              <User className="h-5 w-5" />
                            </div>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              className="pl-10 w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Full Name"
                              required
                            />
                          </div>

                          {/* Email */}
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-500">
                              <Mail className="h-5 w-5" />
                            </div>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className="pl-10 w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Email Address"
                              required
                            />
                          </div>

                          {/* Phone */}
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-500">
                              <Phone className="h-5 w-5" />
                            </div>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="pl-10 w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Phone Number (Optional)"
                            />
                          </div>

                          {/* Travelers + Dates */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-500">
                                <Users className="h-5 w-5" />
                              </div>
                              <select
                                id="travelers"
                                name="travelers"
                                value={formData.travelers}
                                onChange={handleInputChange}
                                className="pl-10 w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                                required
                              >
                                <option value="1">1 Traveler</option>
                                <option value="2">2 Travelers</option>
                                <option value="3">3 Travelers</option>
                                <option value="4">4 Travelers</option>
                                <option value="4+">4+ Travelers</option>
                              </select>
                            </div>

                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-500">
                                <Calendar className="h-5 w-5" />
                              </div>
                              <input
                                type="text"
                                id="dates"
                                name="dates"
                                value={formData.dates}
                                onChange={handleInputChange}
                                className="pl-10 w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Travel Dates"
                                required
                              />
                            </div>
                          </div>

                          {/* Notes */}
                          <div>
                            <textarea
                              id="notes"
                              name="notes"
                              value={formData.notes}
                              onChange={handleInputChange}
                              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Special requests or notes"
                              rows={3}
                            />
                          </div>
                        </div>

                        {/* Security Notice */}
                        <div className="bg-gray-50 p-4 rounded-xl mt-4">
                          <div className="flex items-start mb-2">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                            <p className="text-sm text-gray-600">
                              Your information is securely encrypted. We never
                              share your details with third parties.
                            </p>
                          </div>
                        </div>

                        {/* Privacy Policy Disclaimer */}
                        <p className="text-xs text-gray-500 pt-2">
                          We respect your privacy. See our&nbsp;
                          <a
                            href="/privacy-policy"
                            className="underline text-blue-600"
                          >
                            Privacy Policy
                          </a>
                          .
                        </p>

                        {/* Submit Button */}
                        <div className="pt-4">
                          <button
                            type="submit"
                            className="w-full font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all hover:opacity-90 bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                          >
                            Get Custom Quote <ArrowRight size={18} />
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 px-4">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-5">
                      <CheckCircle className="h-12 w-12 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      Thank You For Your Inquiry!
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      Our travel specialist will contact you within{" "}
                      <span className="font-semibold text-blue-600">
                        24 hours
                      </span>{" "}
                      with personalized options for your{" "}
                      {selectedDestination.name} trip.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={resetModal}
                        className="px-6 py-3 border border-blue-500 text-blue-600 hover:bg-blue-50 font-bold rounded-xl transition-all"
                      >
                        Browse More Destinations
                      </button>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl transition-all hover:opacity-90"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

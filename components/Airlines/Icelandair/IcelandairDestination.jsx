import { MapPin, Star, ChevronRight, Phone } from "lucide-react";

export default function IcelandairDestination() {
  const destinations = [
    {
      country: "Iceland",
      cities: "Reykjavík",
      icon: "🇮🇸",
      highlights: "Blue Lagoon, Northern Lights, Golden Circle tours",
      image: "/images/reykjavik.webp",
    },
    {
      country: "United Kingdom",
      cities: "London & Manchester",
      icon: "🇬🇧",
      highlights: "Historic landmarks & shopping hotspots",
      image: "/images/london.webp",
    },
    {
      country: "France",
      cities: "Paris",
      icon: "🇫🇷",
      highlights: "Eiffel Tower, cafes, & charming streets",
      image: "/images/paris.webp",
    },
    {
      country: "Netherlands",
      cities: "Amsterdam",
      icon: "🇳🇱",
      highlights: "Canals, tulips, art museums",
      image: "/images/amsterdam.webp",
    },
    {
      country: "Germany",
      cities: "Berlin & Frankfurt",
      icon: "🇩🇪",
      highlights: "History, nightlife & more",
      image: "/images/berlin.webp",
    },
    {
      country: "Switzerland",
      cities: "Zurich & Geneva",
      icon: "🇨🇭",
      highlights: "Lakes, luxury, and Swiss Alps",
      image: "/images/zurich.webp",
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-[#06196b]/10 text-[#06196b] text-sm font-semibold px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 mr-2" />
            ICELANDAIR DESTINATIONS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#00205B] mb-4">
            Don't Just Travel — Make Your Journey Unforgettable
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore Europe's most captivating cities with Icelandair's
            convenient routes
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100"
            >
              <div className="relative h-48">
                <img
                  src={destination.image}
                  alt={`${destination.cities}, ${destination.country}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-2 text-white">
                      {destination.icon}
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      {destination.cities}
                    </h3>
                  </div>
                  <p className="text-white/90 text-sm">{destination.country}</p>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-[#06196b] mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-gray-600">{destination.highlights}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Conversion CTA */}
        <div className="bg-gradient-to-r from-[#00205B] to-[#06196b] rounded-xl p-8 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              Multi-City Europe Flights Starting Under $500 Roundtrip
            </h3>
            <p className="text-lg mb-6">
              Create your perfect European itinerary with our Icelandair
              specialists
            </p>

            {/* Benefit Bullets */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-[#FFD400]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Call Now to Book Icelandair Flights Instantly</span>
              </div>
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-[#FFD400]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Speak with Our 24/7 Travel Desk</span>
              </div>
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-[#FFD400]"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Hassle-Free Booking</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#FFD400] hover:bg-[#E6C000] text-[#00205B] font-bold py-3 px-8 rounded-full flex items-center justify-center transition-colors shadow-lg hover:shadow-[#FFD400]/40">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-full flex items-center justify-center border border-white transition-colors">
                Request Callback
              </button>
            </div>

            <p className="text-sm mt-4 text-white/80">
              Limited availability. Includes all taxes. Terms apply.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

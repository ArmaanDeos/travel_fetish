import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const UnitedAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Smarter, Travel Better — Book United Airlines Flights & Explore
          the World
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>United Airlines</strong>, one of the largest
          and most trusted carriers in the world. With over{" "}
          <strong>95 years of aviation excellence</strong>, United connects
          passengers to <strong>340+ destinations across 6 continents</strong>,
          combining modern innovation, exceptional comfort, and world-class
          service.
          <br />
          <br />
          Whether you're flying across the USA, heading to Europe, or connecting
          globally, United Airlines offers a seamless travel experience. From
          easy online bookings to premium cabin services,{" "}
          <strong>
            United brings you closer to the people and places that matter most
          </strong>
          .
          <br />
          <br />
          With nonstop flights between <strong>New York and London</strong>,
          <strong> Los Angeles and Paris</strong>, and{" "}
          <strong>Chicago and Frankfurt</strong>, United's extensive network
          makes your dream destinations easily accessible.
        </p>

        {/* Why Choose United Airlines */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Choose United Airlines? Your Journey, Perfected.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              United Airlines goes beyond simply flying you from point A to
              point B. We focus on delivering an{" "}
              <strong>elevated travel experience</strong>, backed by premium
              cabins, innovative technology, and exceptional customer care.
              Whether you travel for leisure, business, or family vacations,
              United ensures a smooth and stress-free journey from booking to
              boarding.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Fly United? Call Our 24/7 Booking Desk Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* United Airlines Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The United Airlines Advantage: Why Millions Choose Us Every Year
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Expansive Route Network:</strong> United connects you
                  to over
                  <strong> 340 destinations worldwide</strong>, including top
                  U.S. cities and international hubs like{" "}
                  <strong>London, Paris, Frankfurt, and Tokyo</strong>.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Cabins Designed for Comfort:</strong> Choose from
                  <strong> Economy</strong>, <strong>Premium Plus</strong>,
                  <strong> Business Polaris</strong>, and{" "}
                  <strong>United First</strong>, each tailored to your budget
                  and travel style.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Polaris Business Class:</strong> Experience lie-flat
                  seats, chef-curated dining, Saks Fifth Avenue bedding, and
                  priority boarding for unparalleled comfort.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>MileagePlus Loyalty Program:</strong> Earn miles on
                  flights, hotels, and car rentals, and redeem them for
                  upgrades, free flights, and exclusive lounge access worldwide.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Policy:</strong> Enjoy flexible
                  baggage allowances, with multiple checked bags included on
                  most international fares.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Booking Confidence */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your United Airlines Flights with Confidence
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Booking flights with United is quick and effortless. Use our
            advanced booking tools to explore <strong>low fares</strong>,{" "}
            <strong>multi-city itineraries</strong>, and premium travel options.
            Need personalized help? Call our travel desk at{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>
            .
            <br />
            <br />
            United offers nonstop departures from major U.S. hubs including
            <strong> New York (JFK)</strong>, <strong>Chicago (ORD)</strong>,
            <strong> Los Angeles (LAX)</strong>,{" "}
            <strong>San Francisco (SFO)</strong>, and
            <strong> Washington D.C. (IAD)</strong> to popular European
            destinations such as
            <strong> London, Frankfurt, Zurich, and Paris</strong>.
          </p>

          {/* FAQs */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is the best time to book a United Airlines flight?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: For the lowest fares, book{" "}
              <strong>2–3 months in advance</strong>. However, United frequently
              offers <strong>flash sales</strong> and
              <strong> last-minute deals</strong> — perfect for spontaneous
              travelers.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is United's baggage allowance?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Economy fares typically include{" "}
              <strong>1 free checked bag</strong>, while Premium Plus, Polaris,
              and United First offer more generous baggage allowances.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does United offer nonstop flights between the USA and Europe?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Absolutely! United operates nonstop flights from
              <strong>
                {" "}
                New York, Chicago, Washington, San Francisco, and Los Angeles
              </strong>
              to top European cities including
              <strong> London, Paris, Frankfurt, Munich, and Zurich</strong>.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I contact United Airlines for booking assistance?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: For personalized booking support, call our 24/7 United Airlines
              booking desk at{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              . Our travel experts are ready to assist with reservations,
              upgrades, and special requests.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default UnitedAirlinesContent;

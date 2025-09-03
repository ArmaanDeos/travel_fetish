import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const QatarAirwaysContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Beyond Luxury — Book Qatar Airways Flights & Discover Unmatched
          Comfort, Service, and Connectivity
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>Qatar Airways</strong>, the flag carrier of
          Qatar and one of the world’s most
          <strong> award-winning, five-star airlines</strong>. Consistently
          ranked among the top airlines globally, Qatar Airways is synonymous
          with <strong>luxury, innovation, and excellence in air travel</strong>
          . Operating from its state-of-the-art hub at{" "}
          <strong>Hamad International Airport (DOH)</strong>, Qatar Airways
          connects travelers to more than{" "}
          <strong>170 destinations worldwide</strong>, spanning the USA, Europe,
          the Middle East, Africa, and Asia.
          <br />
          <br />
          Whether you're traveling for business, leisure, or family vacations,
          Qatar Airways delivers an unmatched flying experience. From its
          revolutionary <strong>Qsuite Business Class</strong> to award-winning
          hospitality, seamless connections, and competitive fares, we redefine
          what premium travel truly means.
          <br />
          <br />
          With Qatar Airways, every journey begins with a promise:{" "}
          <strong>luxury at every altitude</strong>. Fly from top U.S. cities
          like{" "}
          <strong>New York, Los Angeles, Chicago, Miami, and Dallas</strong> to
          world-renowned European destinations such as{" "}
          <strong>London, Paris, Rome, Frankfurt, and Zurich</strong> — all
          while enjoying an experience that's simply world-class.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Qatar Airways */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Qatar Airways? Experience the Art of Luxury Travel.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Qatar Airways goes far beyond simply taking you to your
              destination — it creates an experience that blends
              <strong> luxury, innovation, and world-class service</strong>. As
              a <strong>Skytrax 5-Star Airline</strong> and multiple-time winner
              of the “<strong>Airline of the Year</strong>” award, Qatar Airways
              has set the benchmark for premium travel.
              <br />
              <br />
              From the moment you book your ticket until you arrive at your
              destination, every step of the journey reflects{" "}
              <strong>excellence, comfort, and personalization</strong>. Whether
              you're flying Economy, Business, or First Class, you’ll enjoy
              best-in-class service, superior comfort, and unmatched
              reliability.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book Your Qatar Airways Flight? Call Our 24/7 Booking
              Desk:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Qatar Airways Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The Qatar Airways Advantage: Luxury, Connectivity & Excellence
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Extensive Global Network:</strong> Fly to over
                  <strong> 170+ destinations</strong> worldwide. Qatar Airways
                  connects U.S. cities like
                  <strong> New York (JFK)</strong>,{" "}
                  <strong>Los Angeles (LAX)</strong>,{" "}
                  <strong>Chicago (ORD)</strong>, and
                  <strong> Miami (MIA)</strong> with European hubs including{" "}
                  <strong>London, Paris, Rome, Berlin, Zurich</strong>, and
                  beyond.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>The Qsuite — Business Class Redefined:</strong>{" "}
                  Experience the world’s
                  <strong> most luxurious business class</strong> with private
                  suites, lie-flat beds, sliding privacy doors, in-suite dining,
                  and personalized service. The Qsuite sets a new benchmark in
                  premium travel.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Award-Winning Hospitality:</strong> Qatar Airways’
                  cabin crew has won
                  <strong> multiple Skytrax awards</strong> for providing warm,
                  attentive, and personalized service — ensuring an
                  extraordinary journey from takeoff to landing.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Unmatched Inflight Entertainment:</strong> Enjoy more
                  than
                  <strong> 6,000 hours</strong> of movies, TV shows, music, and
                  games on the award-winning
                  <strong> Oryx One system</strong>, ensuring your journey is
                  entertaining and relaxing.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Policy:</strong> Qatar Airways offers
                  one of the
                  <strong> most flexible baggage allowances</strong> globally —
                  Economy Class includes
                  <strong> up to 25-30kg</strong>, while Business and First
                  Class passengers enjoy
                  <strong> 40kg+</strong> plus priority handling.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Booking & Journey Section */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your Qatar Airways Flights with Confidence
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Booking your Qatar Airways ticket has never been easier. Use our
            simple search tools to explore
            <strong> low fares, exclusive deals, and last-minute offers</strong>
            . Whether you’re flying one-way, round-trip, or multi-city, Qatar
            Airways ensures a seamless experience from start to finish.
            <br />
            <br />
            Our U.S. departures include <strong>New York (JFK)</strong>,{" "}
            <strong>Los Angeles (LAX)</strong>,<strong> Chicago (ORD)</strong>,{" "}
            <strong>Miami (MIA)</strong>, <strong>Dallas (DFW)</strong>, and
            more. From these hubs, we offer <strong>nonstop flights</strong> to{" "}
            <strong>Doha (DOH)</strong>, connecting you instantly to Europe,
            Asia, and Africa.
            <br />
            <br />
            With award-winning service, state-of-the-art aircraft, and
            competitive prices, Qatar Airways is the
            <strong> ultimate choice for USA to Europe travel</strong>.
          </p>

          {/* FAQs */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions — Qatar Airways Flights
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What makes Qatar Airways different from other airlines?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Qatar Airways is consistently ranked among the{" "}
              <strong>top airlines in the world</strong> due to its
              award-winning Qsuite Business Class, exceptional hospitality,
              advanced fleet, and unmatched global connectivity.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does Qatar Airways fly directly between the USA and Europe?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Qatar Airways connects U.S. cities with Europe via{" "}
              <strong>Doha Hamad International Airport</strong>, offering quick
              layovers and seamless onward connections to major European
              destinations like
              <strong>
                {" "}
                London, Paris, Frankfurt, Zurich, Rome, and Amsterdam
              </strong>
              .
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How much baggage does Qatar Airways allow?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Economy Class passengers can check <strong>25-30kg</strong>,
              Premium Economy enjoys
              <strong>35kg</strong>, and Business/First Class can carry{" "}
              <strong>40kg+</strong> plus
              <strong> two cabin bags</strong>. Always confirm at booking for
              your fare type.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I book cheap Qatar Airways flights?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: To secure the best fares, book{" "}
              <strong>2–3 months in advance</strong>. However, Qatar Airways
              also offers
              <strong>
                {" "}
                flash deals, promo discounts, and last-minute offers
              </strong>
              . For personalized assistance, call us at{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default QatarAirwaysContent;

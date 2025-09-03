import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const AmericanAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Further, Fly Smarter — Book American Airlines Flights & Unlock
          Exclusive Travel Deals
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome to <strong>American Airlines</strong> — the largest airline in
          the United States and a global leader in modern air travel. With a
          history spanning over <strong>95 years</strong>, American Airlines
          connects you to more than{" "}
          <strong>350 destinations across 60+ countries</strong>, offering
          unmatched comfort, reliability, and premium services designed to make
          your journey extraordinary.
          <br />
          <br />
          Whether you’re booking a spontaneous weekend getaway, planning a
          business trip, or embarking on an international adventure, American
          Airlines delivers a seamless travel experience from booking to
          boarding. Our commitment to{" "}
          <strong>
            cutting-edge technology, passenger comfort, and award-winning
            service
          </strong>{" "}
          makes us the top choice for millions of travelers every year.
          <br />
          <br />
          With direct flights from major U.S. cities like{" "}
          <strong>New York, Los Angeles, Miami, Dallas, and Chicago</strong> to
          destinations worldwide — including{" "}
          <strong>London, Paris, Tokyo, Dubai, and São Paulo</strong> — American
          Airlines ensures your next dream vacation or business meeting is just
          a booking away.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose AA */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly American Airlines? Comfort. Connectivity. Convenience.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              At American Airlines, we believe flying should be more than just a
              journey — it should be an{" "}
              <strong>unforgettable experience</strong>. With an extensive
              global network, state-of-the-art aircraft, exceptional customer
              service, and unbeatable perks, American Airlines redefines the way
              you travel. Whether you’re flying economy or indulging in{" "}
              <strong>Flagship First Class</strong>, every passenger enjoys a
              journey built around comfort and choice.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book? Call Our American Airlines Booking Desk Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* American Airlines Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The American Advantage: Why Millions Trust Us Every Year
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Unmatched Global Reach:</strong> American Airlines
                  connects you to over{" "}
                  <strong>350 destinations worldwide</strong>, including{" "}
                  <strong>120+ international cities</strong>. From{" "}
                  <strong>Dallas to London</strong>,{" "}
                  <strong>Miami to Paris</strong>, and{" "}
                  <strong>Chicago to Tokyo</strong>, we make the world more
                  accessible than ever.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Cabin Options for Every Traveler:</strong> Choose from{" "}
                  <strong>Main Cabin</strong> for affordability,{" "}
                  <strong>Main Cabin Extra</strong> for added legroom,{" "}
                  <strong>Premium Economy</strong> for extra comfort,{" "}
                  <strong>Business Class</strong> for lie-flat seats, and{" "}
                  <strong>Flagship First Class</strong> for an ultra-luxury
                  experience featuring private dining and priority services.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>World-Class Inflight Experience:</strong> Enjoy{" "}
                  <strong>high-speed Wi-Fi</strong>,{" "}
                  <strong>on-demand entertainment</strong>, complimentary meals,
                  and beverages designed by award-winning chefs — all while you
                  relax in ergonomically designed seats.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Flexible Baggage Allowance:</strong> American Airlines
                  offers generous baggage policies, including{" "}
                  <strong>free carry-on bags</strong> on most fares and multiple
                  checked-bag options depending on your class of travel.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>AAdvantage Loyalty Program:</strong> Earn and redeem
                  miles on{" "}
                  <strong>
                    flights, hotels, car rentals, and partner airlines
                  </strong>
                  . Upgrade your seat, enjoy free flights, and access{" "}
                  <strong>exclusive lounges</strong> as you climb the membership
                  tiers.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Booking Section */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your American Airlines Flights With Confidence
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Booking your next flight with American Airlines is quick and easy.
            Use our intuitive booking platform to compare fares, manage
            reservations, and unlock <strong>exclusive online deals</strong>.
            For personalized assistance, our dedicated travel experts are just
            one call away at{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>
            .
            <br />
            <br />
            With a vast network of departures from{" "}
            <strong>New York (JFK/LGA)</strong>,{" "}
            <strong>Dallas-Fort Worth (DFW)</strong>,{" "}
            <strong>Chicago O’Hare (ORD)</strong>, <strong>Miami (MIA)</strong>,
            and <strong>Los Angeles (LAX)</strong>, American Airlines connects
            you seamlessly to{" "}
            <strong>London, Paris, Rome, Tokyo, Dubai, and Sydney</strong>.
            Whether you're booking domestic flights or global adventures, we’ve
            got you covered.
          </p>

          {/* FAQs */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions — American Airlines
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: When is the best time to book American Airlines flights?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: We recommend booking <strong>6–8 weeks in advance</strong> for
              domestic flights and <strong>8–12 weeks in advance</strong> for
              international routes to secure the lowest fares. American Airlines
              also offers <strong>last-minute deals</strong> for spontaneous
              travelers.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is American Airlines' baggage policy?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Most fares include <strong>one free carry-on bag</strong>.
              Checked baggage fees vary depending on your destination, but
              premium cabins often include{" "}
              <strong>complimentary checked bags</strong>. For detailed baggage
              information, you can confirm during booking or call our booking
              desk directly.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does American Airlines offer direct international flights?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Yes! American Airlines operates{" "}
              <strong>nonstop international flights</strong> from major U.S.
              hubs including{" "}
              <strong>New York, Dallas, Miami, Chicago, and Los Angeles</strong>{" "}
              to popular destinations in{" "}
              <strong>Europe, Asia, South America, and the Middle East</strong>.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I contact American Airlines for booking help?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: For personalized assistance, call our{" "}
              <strong>24/7 American Airlines Booking Desk</strong> at{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              . Our expert travel advisors will assist with{" "}
              <strong>
                new reservations, upgrades, cancellations, group bookings
              </strong>
              , and <strong>special requests</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default AmericanAirlinesContent;

import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const TurkishAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly the World in Comfort — Book Turkish Airlines Flights & Unlock
          Exceptional Travel Experiences.
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>Turkish Airlines</strong>, the flagship carrier
          of Türkiye and one of the world’s most awarded and trusted airlines.
          With a proud history of <strong>over 90 years</strong> in the aviation
          industry, Turkish Airlines connects travelers to more than{" "}
          <strong>
            340 destinations across Europe, the USA, Asia, Africa, and the
            Middle East
          </strong>
          , making it the airline that flies to more countries than any other in
          the world.
          <br />
          <br />
          Whether you’re planning a relaxing family getaway, a last-minute
          adventure, or a critical business trip, Turkish Airlines is committed
          to making your journey seamless and enjoyable. Our world-class cabins,
          award-winning cuisine, and industry-leading inflight entertainment
          ensure that your travel experience is nothing short of extraordinary.
          <br />
          <br />
          From <strong>Istanbul to New York</strong>,{" "}
          <strong>Los Angeles to London</strong>, and{" "}
          <strong>Dubai to Paris</strong>, Turkish Airlines’ extensive route
          network ensures your dream destination is never far away.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Turkish Airlines */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Turkish Airlines? Experience the Difference.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              At Turkish Airlines, we don’t just transport you from one place to
              another — we deliver a <strong>premium travel experience</strong>{" "}
              that blends comfort, connectivity, and award-winning hospitality.
              As a <strong>Skytrax 5-Star Global Airline</strong>, Turkish
              Airlines is renowned for its innovative cabin designs, gourmet
              onboard meals, and exceptional service. Whether you’re flying for
              business or leisure, we make sure every moment of your journey is
              elevated.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Take Off? Call Our Dedicated Turkish Airlines Booking
              Team Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Turkish Airlines Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The Turkish Airlines Advantage: Fly Better, Explore Further
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Unmatched Global Reach:</strong> With flights to over{" "}
                  <strong>340 destinations in 130+ countries</strong>, Turkish
                  Airlines connects you seamlessly across continents. From{" "}
                  <strong>Istanbul to New York</strong>,{" "}
                  <strong>Los Angeles to Paris</strong>, and{" "}
                  <strong>Miami to Rome</strong>, your next adventure is always
                  within reach.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>World-Class Cabins:</strong> Choose from{" "}
                  <strong>Economy Class</strong> with spacious seating,{" "}
                  <strong>Premium Economy</strong> for extra comfort, or indulge
                  in our <strong>Business Class</strong> featuring lie-flat
                  beds, chef-prepared gourmet meals, and award-winning service.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Award-Winning Cuisine:</strong> Turkish Airlines is
                  globally recognized for its onboard dining experience, curated
                  by expert chefs and inspired by authentic Turkish and
                  international flavors.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Policy:</strong> Enjoy free checked
                  baggage on most routes, plus additional allowances for
                  Business Class travelers. Packing for long-haul journeys has
                  never been easier.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Miles & Smiles Loyalty Program:</strong> Earn and
                  redeem miles on Turkish Airlines flights and Star Alliance
                  partners. Unlock benefits like <strong>free upgrades</strong>,{" "}
                  <strong>priority boarding</strong>, and{" "}
                  <strong>exclusive airport lounge access</strong>.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Journey Section */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your Turkish Airlines Flights with Confidence
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Booking your flight should be simple — and with Turkish Airlines, it
            is. Use our easy-to-navigate booking system to secure{" "}
            <strong>low fares</strong>, <strong>multi-city itineraries</strong>,
            and premium cabin options. Need personal assistance? Call our
            dedicated booking team at{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>
            .
            <br />
            <br />
            Turkish Airlines offers an extensive U.S. network with flights
            departing from major hubs including <strong>
              New York (JFK)
            </strong>, <strong>Los Angeles (LAX)</strong>,{" "}
            <strong>Chicago (ORD)</strong>, <strong>Miami (MIA)</strong>, and{" "}
            <strong>San Francisco (SFO)</strong>, connecting seamlessly to
            European destinations like{" "}
            <strong>London, Paris, Frankfurt, and Rome</strong>.
            <br />
            <br />
            With unmatched hospitality, superior comfort, and cutting-edge
            technology, Turkish Airlines continues to set new standards in
            modern air travel.
          </p>

          {/* FAQs */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is the best time to book a Turkish Airlines flight?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: To secure the lowest fares, we recommend booking at least{" "}
              <strong>2–4 months</strong> in advance. However, Turkish Airlines
              frequently offers <strong>last-minute deals</strong> and{" "}
              <strong>seasonal promotions</strong> on U.S. and European routes.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is Turkish Airlines’ baggage allowance?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Most economy fares include{" "}
              <strong>1–2 free checked bags</strong>. Business Class travelers
              enjoy even more generous baggage allowances. Always confirm the
              exact allowance during booking or by calling our travel desk.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does Turkish Airlines operate direct flights to the USA and
              Europe?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Yes! Turkish Airlines operates nonstop flights from{" "}
              <strong>Istanbul</strong> to key U.S. destinations including{" "}
              <strong>New York, Los Angeles, Chicago, and Miami</strong>, as
              well as major European hubs like{" "}
              <strong>London, Paris, Rome, and Amsterdam</strong>.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I contact Turkish Airlines for booking assistance?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: For a personalized booking experience, call us directly at{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              . Our Turkish Airlines travel experts are available{" "}
              <strong>24/7</strong> to assist you with reservations, upgrades,
              and special requests.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default TurkishAirlinesContent;

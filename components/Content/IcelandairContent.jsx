import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const IcelandAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Beyond Borders — Book Icelandair Flights & Discover the Beauty of
          the World
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>Icelandair</strong> — the gateway between North
          America and Europe! Known for its unique stopover program and
          exceptional Nordic hospitality, Icelandair connects travelers to over{" "}
          <strong>50 destinations worldwide</strong>, making your journey more
          than just a flight — it’s an experience.
          <br />
          <br />
          For decades, Icelandair has been the preferred airline for travelers
          exploring both sides of the Atlantic. Whether you’re heading to{" "}
          <strong>Reykjavík, London, New York, Paris, or Berlin</strong>,
          Icelandair provides unbeatable connectivity with top-notch comfort and
          customer service. With flights linking the USA and Europe, we make
          transatlantic travel seamless, affordable, and unforgettable.
          <br />
          <br />
          From breathtaking landscapes in Iceland to vibrant European capitals,
          your next adventure begins here. Our team ensures that booking,
          boarding, and flying are stress-free, so you can focus on making
          memories. Call our dedicated Icelandair booking desk today at{" "}
          <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
            {phoneNumber}
          </a>{" "}
          and reserve your seat with exclusive deals!
        </p>

        {/* Why Choose Icelandair */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Icelandair? Experience the Difference.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Icelandair goes beyond getting you from point A to point B — we
              curate a travel experience designed around{" "}
              <strong>comfort, convenience, and cultural exploration</strong>.
              Our modern fleet, exclusive stopover perks, and warm Icelandic
              hospitality make us one of the most preferred transatlantic
              carriers. Whether you're traveling for business, leisure, or both,
              Icelandair ensures a smooth, enjoyable, and unforgettable journey.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Explore Europe & Beyond? Call Our Dedicated Icelandair
              Booking Desk:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Icelandair Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The Icelandair Advantage: What Sets Us Apart
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Strategic Transatlantic Hub:</strong> Icelandair
                  connects the USA and Europe through Reykjavík, allowing
                  travelers to explore destinations like{" "}
                  <strong>
                    Paris, London, Berlin, Amsterdam, and Copenhagen
                  </strong>{" "}
                  with short and efficient layovers.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Icelandair Stopover:</strong> Enjoy a{" "}
                  <strong>free multi-day stopover in Iceland</strong> on your
                  way between the USA and Europe. Visit waterfalls, glaciers,
                  volcanoes, and the iconic Blue Lagoon — all without extra
                  airfare.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Cabins Designed for Comfort:</strong> Choose from{" "}
                  <strong>Economy Light</strong> for affordability,{" "}
                  <strong>Economy Standard</strong> for flexibility,{" "}
                  <strong>Saga Premium</strong> for priority services, or{" "}
                  <strong>Saga Premium Plus</strong> for a luxurious
                  transatlantic experience.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Policy:</strong> Icelandair offers
                  competitive baggage allowances, including{" "}
                  <strong>free carry-ons</strong> and flexible checked-bag
                  options depending on fare class.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Saga Club Loyalty Program:</strong> Earn miles on
                  every flight and redeem them for free upgrades, hotel stays,
                  car rentals, and more. Saga members also enjoy exclusive
                  lounge access and priority boarding benefits.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Booking Section */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your Icelandair Flights With Confidence
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Finding affordable flights has never been easier. With Icelandair,
            you can book{" "}
            <strong>
              multi-city itineraries, nonstop transatlantic routes, and
              exclusive stopover packages
            </strong>{" "}
            — all at competitive prices. Our booking experts are available 24/7
            at{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>
            .
            <br />
            <br />
            Icelandair operates direct flights from major U.S. cities, including{" "}
            <strong>New York (JFK)</strong>, <strong>Boston (BOS)</strong>,{" "}
            <strong>Chicago (ORD)</strong>, <strong>Seattle (SEA)</strong>, and{" "}
            <strong>Washington D.C. (IAD)</strong>, seamlessly connecting you to{" "}
            <strong>Reykjavík (KEF)</strong> and onward to over{" "}
            <strong>30 European destinations</strong>.
            <br />
            <br />
            Enjoy a journey that blends affordability, comfort, and adventure —
            all with the reliability of Icelandair’s world-class service.
          </p>

          {/* FAQs */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What makes Icelandair unique compared to other airlines?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Icelandair’s unique stopover program lets you explore Iceland
              for up to <strong>7 days at no additional airfare</strong> on
              transatlantic routes. Plus, our modern fleet, Nordic hospitality,
              and extensive U.S.-Europe connections make us a top choice for
              travelers.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does Icelandair fly nonstop between the USA and Europe?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Yes! Icelandair operates nonstop flights from{" "}
              <strong>
                New York, Boston, Seattle, Chicago, and Washington D.C.
              </strong>{" "}
              to <strong>Reykjavík</strong>, where you can seamlessly connect to
              European cities like{" "}
              <strong>London, Paris, Amsterdam, Copenhagen, and Berlin</strong>.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is Icelandair’s baggage policy?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Economy passengers can bring a{" "}
              <strong>carry-on plus a personal item</strong>. Checked baggage
              allowance depends on your ticket type, while Saga Premium
              travelers enjoy extra baggage benefits and priority handling.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How do I get the best deals on Icelandair flights?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: To grab the lowest fares, book <strong>3–5 months</strong> in
              advance. However, our experts can help you find exclusive
              discounts and last-minute deals by calling{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              .
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I contact Icelandair for booking assistance?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Call our dedicated Icelandair booking desk at{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              . Our specialists are available <strong>24/7</strong> to assist
              you with flight reservations, upgrades, and exclusive route
              offers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default IcelandAirlinesContent;

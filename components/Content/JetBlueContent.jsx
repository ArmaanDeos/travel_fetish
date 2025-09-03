import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const JetBlueAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Smarter with JetBlue Airways — Book Flights, Save Big & Travel
          Better!
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>JetBlue Airways</strong>, one of the leading
          low-cost airlines in the United States, renowned for its exceptional
          customer service, spacious seating, and premium in-flight experience.
          With its main hubs at{" "}
          <strong>
            New York (JFK), Boston (BOS), Fort Lauderdale (FLL), Orlando (MCO),
            and Los Angeles (LAX)
          </strong>
          , JetBlue connects travelers to over{" "}
          <strong>100+ domestic and international destinations</strong> across
          the United States, the Caribbean, Latin America, and Europe.
          <br />
          <br />
          JetBlue isn’t just a low-cost airline — it’s redefining affordable air
          travel. From extra legroom and free Wi-Fi to award-winning customer
          satisfaction, the airline delivers comfort and value on every journey.
          Whether you're planning a{" "}
          <strong>
            quick getaway, a business trip, or an international vacation
          </strong>
          , JetBlue offers the right fare for every traveler.
          <br />
          <br />
          This comprehensive guide walks you through everything you need to know
          about flying with JetBlue Airways — including popular routes, cabin
          options, baggage policies, TrueBlue loyalty benefits, and insider tips
          to maximize your savings. For instant booking assistance or exclusive
          discounts, call our JetBlue specialists at{" "}
          <a href={`tel:${phoneNumber}`} className="text-[#003876] underline">
            {phoneNumber}
          </a>
          . Our team is available 24/7 to secure the lowest fares for you.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose JetBlue */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly JetBlue Airways? America’s Most Loved Low-Cost Carrier.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              JetBlue is known for delivering{" "}
              <strong>affordable flights without compromising comfort</strong>.
              As one of the most customer-friendly airlines in the U.S., JetBlue
              offers extra legroom, complimentary snacks,{" "}
              <strong>free high-speed Wi-Fi (“Fly-Fi”)</strong>, and top-notch
              in-flight entertainment on every seat — all at no additional cost.
              <br />
              <br />
              The airline operates a modern fleet of Airbus A321s, A220s, and
              Embraer E190 aircraft, designed for a quieter, smoother flying
              experience. Whether flying economy or Mint® premium class, JetBlue
              ensures a superior journey backed by award-winning service and
              budget-friendly pricing.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book? Call Our JetBlue Airways Desk Now:{" "}
              <a href={`tel:${phoneNumber}`} className="text-[#003876]">
                {phoneNumber}
              </a>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Speak directly with our JetBlue booking experts to find{" "}
              <strong>
                exclusive flight deals, upgrades, and flexible fares
              </strong>
              . Whether you’re booking a last-minute trip or planning months in
              advance, we’ll help you secure the{" "}
              <strong>lowest JetBlue airfares</strong> and personalized travel
              itineraries.
            </p>
          </div>

          {/* JetBlue Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Travelers Choose JetBlue: Key Advantages
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#003876] mt-1" />
                <span>
                  <strong>More Legroom in Economy:</strong> JetBlue offers the
                  most legroom in coach compared to any U.S. low-cost airline.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#003876] mt-1" />
                <span>
                  <strong>Free Fly-Fi Wi-Fi:</strong> Stay connected in the air
                  with fast, complimentary Wi-Fi on nearly all flights.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#003876] mt-1" />
                <span>
                  <strong>Mint® Premium Experience:</strong> JetBlue’s business
                  class offers lie-flat seats, curated dining, and private
                  suites on select long-haul routes.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#003876] mt-1" />
                <span>
                  <strong>TrueBlue Loyalty Program:</strong> Earn and redeem
                  points easily with no blackout dates and generous reward
                  perks.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#003876] mt-1" />
                <span>
                  <strong>Expanding International Network:</strong> Fly to top
                  destinations across the U.S., Caribbean, Mexico, South
                  America, and Europe — including nonstop service to{" "}
                  <strong>London, Paris, Amsterdam, and more</strong>.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* JetBlue Cabins & Experience */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            JetBlue Cabin Classes & Onboard Experience
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong>Core Economy Class</strong> — Enjoy comfortable seats with
            extra legroom, complimentary snacks, entertainment, and{" "}
            <strong>free Wi-Fi</strong> on most routes.
            <br />
            <br />
            <strong>Even More Space Seats</strong> — Upgrade your economy
            experience with 7 inches of additional legroom, early boarding, and
            priority access to overhead bins.
            <br />
            <br />
            <strong>Mint® Premium Class</strong> — JetBlue’s business class
            service features{" "}
            <strong>
              fully lie-flat seats, artisanal dining, private suites
            </strong>
            , and dedicated premium check-in. Available on select
            transcontinental and transatlantic routes.
          </p>
        </div>

        {/* Popular JetBlue Routes */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Popular JetBlue Airways Routes Across the U.S. & Beyond
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            JetBlue serves more than{" "}
            <strong>
              100+ destinations in the U.S., the Caribbean, Latin America, and
              Europe
            </strong>
            . Here are some of the most popular nonstop routes:
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">From the USA</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>New York (JFK) → London (LGW/LHR)</strong> — nonstop
                    flights connecting two of the world’s busiest hubs.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Boston (BOS) → Paris (CDG)</strong> — direct flights
                    from JetBlue’s Northeast hub to Europe’s heart.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Fort Lauderdale (FLL) → Cancun (CUN)</strong> —
                    perfect for a Caribbean getaway.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Los Angeles (LAX) → New York (JFK)</strong> — a
                    premium transcontinental experience with Mint® service.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">
                Top International Routes
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Orlando (MCO) → San Juan (SJU)</strong> — ideal for
                    Caribbean travelers.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Newark (EWR) → Aruba (AUA)</strong> — nonstop access
                    to one of the Caribbean’s top beaches.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Boston (BOS) → Amsterdam (AMS)</strong> — explore
                    Europe with JetBlue’s new transatlantic service.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Fort Lauderdale (FLL) → Punta Cana (PUJ)</strong> —
                    top-rated flights to the Dominican Republic.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            Looking for the best JetBlue routes and deals? Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#003876] underline">
              {phoneNumber}
            </a>{" "}
            and let our experts customize the perfect itinerary for you.
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Frequently Asked Questions About JetBlue Airways
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does JetBlue offer free Wi-Fi on flights?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes! JetBlue provides complimentary high-speed Wi-Fi (“Fly-Fi”)
            on nearly all domestic and select international flights.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is JetBlue’s baggage policy?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: JetBlue allows one personal item for free. Checked baggage fees
            vary depending on your fare type, but Mint® and Mosaic elite members
            often get complimentary checked bags.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does JetBlue fly internationally?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes. JetBlue offers flights to Europe, Mexico, the Caribbean,
            South America, and Central America — with nonstop service to cities
            like <strong>London, Paris, Amsterdam, and Cancun</strong>.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How does the JetBlue TrueBlue rewards program work?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: JetBlue’s TrueBlue loyalty program lets travelers earn points on
            flights, hotel stays, car rentals, and partner purchases. Points can
            be redeemed for free flights with <strong>no blackout dates</strong>
            .
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How do I book JetBlue flights today?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Call our dedicated JetBlue booking desk at{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#003876] underline">
              {phoneNumber}
            </a>{" "}
            for instant reservations, upgrades, and access to exclusive JetBlue
            deals.
          </p>
        </div>
      </section>
    </>
  );
};

export default JetBlueAirlinesContent;

import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const LOTPolishAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Discover Europe & Beyond — Book LOT Polish Airlines Flights with
          Confidence
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>LOT Polish Airlines</strong>, Poland’s national
          carrier and a trusted bridge between Central Europe and the world.
          Operating from its major hub at{" "}
          <strong>Warsaw Chopin Airport (WAW)</strong>, LOT offers a modern
          fleet, thoughtful service, and strong connectivity across Europe,
          North America and beyond. Whether you’re planning a business trip to
          Warsaw, a cultural escape to Kraków, or a long-haul crossing to New
          York or Toronto, LOT delivers reliable schedules and competitive fares
          designed for today’s traveler.
          <br />
          <br />
          This guide mirrors the structure you like — clear sections, practical
          tips, and a complete walkthrough of cabins, popular routes, baggage,
          loyalty perks, and booking advice. When you’re ready to book or need
          expert help tailoring a multi-city itinerary, call our LOT specialists
          at{" "}
          <a href={`tel:${phoneNumber}`} className="text-blue-600 underline">
            {phoneNumber}
          </a>
          . Our team at TravelFetish is available 24/7 to help you secure the
          best fares and tailor travel plans to your needs.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose LOT */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly LOT Polish Airlines? Central Europe’s Seamless Connector.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              LOT blends Polish hospitality with efficient European operations.
              As a member of <strong>Star Alliance</strong>, LOT gives you
              access to hundreds of destinations through seamless partner
              connections, easy baggage transfers, and reciprocal frequent-flyer
              benefits. The airline operates modern aircraft — including Boeing
              787 Dreamliners on long-haul routes — bringing improved cabin
              comfort, better air quality, and reduced jet lag for overnight
              flights.
              <br />
              <br />
              Travelers choose LOT for a combination of strengths: competitive
              pricing across Europe and North America, robust seasonal services,
              and frequent schedules that make short business trips or extended
              holidays easier to plan. LOT’s footprint across Central and
              Eastern Europe also makes it a preferred carrier for travelers
              seeking connections to cities that larger carriers may not serve
              directly.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book? Call Our LOT Polish Airlines Desk Now:{" "}
              <a href={`tel:${phoneNumber}`} className="text-blue-600">
                {phoneNumber}
              </a>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Our TravelFetish LOT specialists know the best routings, seasonal
              deals, and how to build multi-stop itineraries that maximize your
              time and minimize cost. Call us for group bookings, complex
              itineraries, or to request seat assignments and special meals.
            </p>
          </div>

          {/* LOT Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              LOT Highlights: What Sets LOT Apart
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Strategic Central-Eastern European Hub:</strong>{" "}
                  Warsaw connects easily to major European cities and provides
                  efficient onward connections to North America and Asia.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Modern Long-Haul Fleet:</strong> LOT operates Boeing
                  787 Dreamliners on key transatlantic routes, delivering better
                  cabin pressure, humidity and quieter cabins for a more restful
                  flight.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Star Alliance Connectivity:</strong> Book seamless
                  itineraries with partner carriers and enjoy lounge access and
                  mileage accrual across a huge global network.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Business-Friendly Services:</strong> Frequent daily
                  schedules, generous business-class amenities, and corporate
                  support make LOT an excellent choice for business travel.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Competitive Seasonal Fares:</strong> LOT often runs
                  sales and targeted promotions—especially for shoulder seasons
                  and early-bird transatlantic departures.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Cabins & Onboard Experience */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Cabins & Onboard Experience: From Economy to LOT Business
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong>Economy Class</strong> on LOT is designed for comfort and
            value. Expect ergonomic seats, complimentary or buy-on-board meal
            options on short sectors, and personal entertainment on long-haul
            flights. LOT’s economy offers competitive checked baggage allowances
            depending on fare class and route.
            <br />
            <br />
            <strong>Premium/Comfort Economy</strong> (where available) provides
            additional legroom, priority boarding, and a more relaxed cabin
            environment—ideal for taller passengers or those wanting a little
            extra space without upgrading to Business.
            <br />
            <br />
            <strong>LOT Business Class</strong> — particularly on the Dreamliner
            fleet — delivers lie-flat seats on long-haul flights, elevated
            dining, amenity kits, and lounge access in major gateways. Business
            passengers also benefit from priority check-in and dedicated service
            aimed at creating productive, restful journeys.
            <br />
            <br />
            Families appreciate LOT’s attention to practical details: child
            meals, bassinet availability on long-haul routes, and friendly
            ground staff who help with connecting flights across the alliance.
          </p>
        </div>

        {/* Popular USA & Europe Routes */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Popular LOT Polish Routes Between the USA & Europe
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            LOT connects major North American gateways with Warsaw and offers
            onward connections throughout Europe. Below are typical popular
            routings that combine convenience with broad European access:
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">From the USA</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>New York (JFK) → Warsaw (WAW)</strong> — direct
                    service that opens Central and Eastern Europe for visitors.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Chicago (ORD) → Warsaw (WAW)</strong> — a popular
                    business route with one-stop and seasonal direct options.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Toronto (YYZ) → Warsaw (WAW)</strong> — excellent
                    for transatlantic leisure and family travel.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Los Angeles (LAX) / San Francisco (SFO)</strong> —
                    seasonal services or one-stop options deliver West Coast
                    travelers to Europe via WAW.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">From Europe</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Warsaw (WAW) → London (LHR)</strong> — frequent
                    daily flights, ideal for business travelers.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Warsaw (WAW) → Paris (CDG)</strong> — convenient
                    connections to the French market and onward European
                    destinations.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Warsaw (WAW) → Rome (FCO)</strong> — perfect for
                    leisure travelers combining cultural cities in one trip.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Warsaw (WAW) → Berlin (BER)</strong> — short hops
                    across Central Europe that pair well with multi-city
                    itineraries.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            Need help selecting the ideal routing or matching flights with your
            meetings or tour dates? Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-blue-600 underline">
              {phoneNumber}
            </a>{" "}
            and our TravelFetish experts will compare schedules, aircraft and
            fares to create the most efficient itinerary for your plans.
          </p>
        </div>

        {/* Baggage, Check-in & Practical Info */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Baggage, Check-in & Practical Travel Tips
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong>Baggage:</strong> LOT’s baggage allowance varies by fare
            class and route. Most Economy fares include at least one checked bag
            on transatlantic and many European flights; Premium and Business
            fares include higher allowances. Always confirm your allowance when
            booking and consider pre-purchasing extra allowance if you travel
            with sports equipment or heavy luggage.
            <br />
            <br />
            <strong>Check-in & Boarding:</strong> Online check-in typically
            opens 24 hours before departure for international flights. For long
            haul and premium passengers, arrive early to take advantage of
            priority check-in and lounge access. LOT’s ground staff will assist
            with transfer connections and through-checked luggage for allied
            Star Alliance itineraries.
            <br />
            <br />
            <strong>Visas & Health:</strong> When traveling to Schengen or the
            UK, verify visa requirements well ahead of travel. For transatlantic
            travelers, ensure your passport validity and any visa/ESTA entries
            are in order. Our TravelFetish advisors will remind you of common
            entry requirements when booking.
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Frequently Asked Questions
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: When is the best time to book LOT Polish Airlines flights?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: For the best fares on popular seasons, book 2–4 months in
            advance. LOT regularly runs promotions; flexible dates and midweek
            departures can often reduce fares. If you need to travel at short
            notice, call our desk and we’ll search for last-minute availability
            and any published discounts.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How do I earn and use LOT Miles?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: LOT’s frequent-flyer program (Miles & More partner options or LOT
            specific program depending on route) lets you earn miles on flights
            and partners. Miles can be redeemed for flights, upgrades, or
            ancillary services. Ask our TravelFetish agents about best practices
            to maximize mileage accrual and combine partner flights for faster
            redemptions.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does LOT offer direct flights to the USA?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes. LOT operates direct flights from Warsaw to select North
            American gateways like New York, Chicago and Toronto; seasonal
            services and codeshares can expand options. We’ll help you find the
            best nonstop or single-connection itinerary for your dates.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How can I get customized help booking LOT flights now?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Call our TravelFetish LOT specialists at{" "}
            <a href={`tel:${phoneNumber}`} className="text-blue-600 underline">
              {phoneNumber}
            </a>
            . We’ll handle group bookings, complex multi-city itineraries,
            corporate travel arrangements, seat requests, special meals and any
            other travel preferences to ensure a smooth, personalized booking
            experience.
          </p>
        </div>
      </section>
    </>
  );
};

export default LOTPolishAirlinesContent;

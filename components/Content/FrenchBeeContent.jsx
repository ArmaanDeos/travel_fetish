import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const FrenchBeeAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Smart, Fly Affordable — Book French bee Airlines Flights & Save
          Big!
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>French bee Airlines</strong>, France’s premier
          low-cost, long-haul airline connecting the USA, Paris, and beyond.
          Operating from its main hub at{" "}
          <strong>Paris Orly Airport (ORY)</strong>, French bee is redefining
          budget-friendly travel without compromising on comfort or quality.
          Specializing in direct flights between the{" "}
          <strong>United States, French Polynesia, and Europe</strong>, French
          bee combines low fares, modern aircraft, and French hospitality for a
          truly unique experience.
          <br />
          <br />
          Whether you’re planning a <strong>romantic Paris getaway</strong>, a{" "}
          <strong>beach escape to Tahiti</strong>, or convenient{" "}
          <strong>USA ⇄ Europe flights</strong>, French bee offers unbeatable
          options with flexibility and affordability in mind. Their sleek{" "}
          <strong>Airbus A350 fleet</strong> ensures a comfortable journey,
          premium in-flight entertainment, and options for travelers of all
          budgets.
          <br />
          <br />
          This detailed guide gives you everything you need to know about{" "}
          <strong>French bee Airlines</strong>—from flight routes and cabin
          choices to baggage policies and insider travel tips. When you're ready
          to book, call our dedicated French bee desk at{" "}
          <a href={`tel:${phoneNumber}`} className="text-[#00ADEF] underline">
            {phoneNumber}
          </a>
          . We're available 24/7 to help you secure the best deals.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose French bee */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly French bee Airlines? Affordable Luxury Across the
              Atlantic.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              French bee has transformed transatlantic travel with{" "}
              <strong>
                ultra-competitive fares, innovative services, and flexible cabin
                options
              </strong>
              . As a modern French airline, it focuses on providing
              high-quality, low-cost travel experiences for vacationers,
              students, and business travelers alike.
              <br />
              <br />
              Flying on state-of-the-art <strong>Airbus A350 aircraft</strong>,
              passengers enjoy quieter cabins, advanced air filtration, spacious
              seating, and upgraded amenities designed for long-haul comfort.
              With direct flights from major U.S. cities like{" "}
              <strong>
                New York, San Francisco, Los Angeles, Miami, and Newark
              </strong>
              , French bee offers convenient and cost-effective connections to
              Paris Orly and beyond.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book? Call Our French bee Airlines Desk Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-[#00ADEF]">
                {phoneNumber}
              </a>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Speak with our French bee specialists to find the best fares,
              upgrades, and route options. Whether you need a quick round-trip
              to Paris, a vacation package to Tahiti, or an affordable one-way
              fare, our experts handle it all—so you can focus on enjoying the
              journey.
            </p>
          </div>

          {/* French bee Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Travelers Love French bee Airlines: Key Advantages
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Unbeatable Low Fares:</strong> Fly to Paris and beyond
                  at prices significantly lower than traditional carriers
                  without compromising quality.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>State-of-the-Art Airbus A350s:</strong> Travel in
                  quiet, eco-friendly cabins with advanced comfort features.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Flexible Fare Options:</strong> Choose between{" "}
                  <strong>Basic Economy</strong>, <strong>Smart Economy</strong>
                  , and <strong>Premium Class</strong> to match your comfort and
                  budget preferences.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Premium Class Perks:</strong> Lie-flat seating,
                  priority boarding, upgraded dining, and complimentary baggage
                  allowances.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Direct U.S. Connections:</strong> Nonstop flights to{" "}
                  <strong>Paris Orly (ORY)</strong> and onward options to
                  destinations across Europe and French Polynesia.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* French bee Cabins & Experience */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            French bee Cabins & Onboard Experience
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong>Basic Economy</strong> offers travelers affordable fares
            with comfortable seating, streaming entertainment, and a
            customizable experience. <strong>Smart Economy</strong> provides
            extra legroom, priority boarding, and included baggage allowances.
            <br />
            <br />
            <strong>Premium Class</strong> redefines long-haul comfort,
            featuring lie-flat seats, luxury dining curated by French chefs,
            exclusive check-in counters, and premium lounges at select airports.
          </p>
        </div>

        {/* Popular USA & Europe Routes */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Popular French bee Airlines Routes Between the USA, Paris & Tahiti
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            French bee connects major U.S. gateways with Paris and French
            Polynesia, making it one of the best-value options for leisure and
            business travelers:
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">From the USA</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>New York (JFK) → Paris Orly (ORY)</strong> — nonstop
                    transatlantic flights with premium options.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>San Francisco (SFO) → Tahiti (PPT)</strong> — the
                    fastest and most affordable way to reach French Polynesia.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Los Angeles (LAX) → Paris Orly (ORY)</strong> —
                    perfect for West Coast-Europe travelers.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Miami (MIA) → Paris Orly (ORY)</strong> — affordable
                    nonstop options for South Florida passengers.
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
                    <strong>Paris Orly (ORY) → Tahiti (PPT)</strong> — direct
                    flights to dreamy island escapes.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Paris Orly (ORY) → Nice (NCE)</strong> — enjoy
                    France’s stunning southern coast.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Paris Orly (ORY) → Rome (FCO)</strong> — combine two
                    iconic European capitals in one trip.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Paris Orly (ORY) → Barcelona (BCN)</strong> —
                    top-rated leisure route for French bee travelers.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            Want personalized help finding the best French bee routes and fares?
            Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#00ADEF] underline">
              {phoneNumber}
            </a>{" "}
            and our experts will build your ideal itinerary.
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Frequently Asked Questions — French bee Airlines
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does French bee fly nonstop from the USA to Paris?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes! French bee operates nonstop flights from New York, Los
            Angeles, San Francisco, Miami, and Newark to Paris Orly Airport.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is French bee’s baggage policy?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Basic Economy includes 1 personal item. Smart Economy includes 1
            carry-on and 1 checked bag. Premium Class passengers receive{" "}
            <strong>two checked bags</strong> at no additional cost.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does French bee offer flights to Tahiti?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes! French bee is one of the few airlines offering nonstop
            flights from Paris and San Francisco to{" "}
            <strong>Papeete, Tahiti</strong>.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does French bee have Wi-Fi onboard?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Absolutely! French bee offers high-speed Wi-Fi packages across
            all cabins, allowing you to stream, browse, and stay connected while
            flying.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How do I book French bee flights right now?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Call our dedicated French bee Airlines booking desk at{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#00ADEF] underline">
              {phoneNumber}
            </a>{" "}
            for 24/7 booking assistance, upgrades, and exclusive deals.
          </p>
        </div>
      </section>
    </>
  );
};

export default FrenchBeeAirlinesContent;

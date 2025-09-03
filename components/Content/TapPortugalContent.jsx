import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const TAPPortugalAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Explore Europe and Beyond — Book TAP Portugal Airlines Flights & Save
          Big!
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>TAP Portugal Airlines</strong>, the flag
          carrier of Portugal and a top choice for transatlantic travelers.
          Operating from its main hub at{" "}
          <strong>Lisbon Humberto Delgado Airport (LIS)</strong>, TAP Portugal
          connects <strong>Europe, the USA, South America, and Africa</strong>{" "}
          with comfort and value. The airline is known for affordable fares,
          exceptional Portuguese hospitality, and an award-winning fleet of
          modern aircraft.
          <br />
          <br />
          Whether you’re planning a <strong>European getaway</strong>, a{" "}
          <strong>business trip to Lisbon or Porto</strong>, or a seamless
          journey between
          <strong> the USA and Europe</strong>, TAP Portugal offers flexible
          fares and convenient connections. From simple roundtrips to{" "}
          <strong>multi-city itineraries</strong> across Europe, you can design
          your perfect journey.
          <br />
          <br />
          This complete guide is your all-in-one resource for booking TAP
          Portugal flights. Learn about cabins, baggage, popular routes,
          stopover perks in Lisbon, and answers to common questions. When you're
          ready to book or need expert help, call our TAP Portugal specialists
          at{" "}
          <a href={`tel:${phoneNumber}`} className="text-green-600 underline">
            {phoneNumber}
          </a>
          . We’re available 24/7 to help you find the best deals.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose TAP Portugal */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly TAP Portugal Airlines? Your Gateway Between Europe and the
              USA.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              TAP Portugal is a preferred choice for transatlantic travelers
              thanks to its{" "}
              <strong>
                affordable fares, modern fleet, and flexible stopover programs
              </strong>
              . As a proud member of the <strong>Star Alliance</strong>, TAP
              offers smooth connections with dozens of partner airlines and
              premium benefits for frequent flyers.
              <br />
              <br />
              With state-of-the-art aircraft like the{" "}
              <strong>Airbus A330neo</strong> and <strong>A321LR</strong>, TAP
              delivers{" "}
              <strong>
                more comfort, larger entertainment screens, lower cabin
                altitude,
              </strong>
              and better fuel efficiency. Travelers enjoy a balance of{" "}
              <strong>value pricing, premium services,</strong> and{" "}
              <strong>flexible itineraries</strong> that make crossing the
              Atlantic easier than ever.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book? Call Our TAP Portugal Airlines Desk Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-green-600">
                {phoneNumber}
              </a>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Speak with our TAP Portugal travel experts who specialize in
              Europe ⇄ USA itineraries, Lisbon stopovers, and multi-city flight
              planning. We'll find you the best fares, upgrades, and schedule
              options—then issue tickets securely and quickly.
            </p>
          </div>

          {/* TAP Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Travelers Love TAP Portugal: Key Advantages
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Affordable Transatlantic Fares:</strong> One of the
                  best-value carriers for flights between the USA and Europe,
                  often priced significantly lower than competitors.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Lisbon Stopover Program:</strong> Enjoy a free
                  stopover in Lisbon or Porto for up to 5 nights on select
                  routes—explore Portugal without extra cost.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Star Alliance Connectivity:</strong> Seamless travel
                  with access to over 1,300 destinations via Star Alliance
                  partners.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Miles&Go Loyalty Program:</strong> Earn and redeem
                  miles easily on TAP and partner airlines, with
                  upgrade-friendly policies and frequent bonus offers.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Flexible Cabin Options:</strong> Choose between
                  discounted Economy, EconomyXtra for extra comfort, and
                  Executive Class for premium service and lounge access.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* TAP Cabins & Experience */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            TAP Portugal Cabins & Onboard Experience
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong>Economy Class</strong> offers great comfort with
            ergonomically designed seating, complimentary meals, and a wide
            selection of in-flight entertainment. <strong>EconomyXtra</strong>{" "}
            provides extra legroom, priority boarding, and enhanced seating
            comfort.
            <br />
            <br />
            <strong>Executive Class (Business)</strong> brings luxury onboard
            with lie-flat seats, premium dining, priority services, and lounge
            access. Whether traveling for leisure or work, TAP ensures a
            relaxing experience from check-in to arrival.
          </p>
        </div>

        {/* Popular USA & Europe Routes */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Popular TAP Portugal Airlines Routes Between the USA & Europe
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            TAP Portugal connects key U.S. cities with Lisbon and Porto,
            offering excellent onward links across Europe. Here are some of the
            most popular routes for leisure and business travelers:
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">From the USA</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>New York (JFK) → Lisbon (LIS)</strong> — the most
                    popular TAP transatlantic route.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Miami (MIA) → Lisbon (LIS)</strong> — ideal for
                    South Florida travelers heading to Europe.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Boston (BOS) → Lisbon (LIS)</strong> — nonstop
                    comfort with onward access to Paris, Rome, and Madrid.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>San Francisco (SFO) → Lisbon (LIS)</strong> —
                    perfect for West Coast-Europe travelers.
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
                    <strong>Lisbon (LIS) → Paris (CDG)</strong> — quick city
                    breaks with daily service.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Lisbon (LIS) → Rome (FCO)</strong> — ideal for
                    travelers combining Portugal & Italy.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Lisbon (LIS) → Barcelona (BCN)</strong> — TAP’s top
                    Iberian connection.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Lisbon (LIS) → Frankfurt (FRA)</strong> — perfect
                    for business travelers.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            Want personalized help finding the best TAP Portugal routes and
            fares? Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-green-600 underline">
              {phoneNumber}
            </a>{" "}
            and our experts will craft the ideal itinerary.
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Frequently Asked Questions
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does TAP Portugal offer a Lisbon stopover program?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes! TAP allows free stopovers of up to 5 nights in Lisbon or
            Porto, perfect for exploring Portugal during your journey.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is TAP Portugal’s baggage policy?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Most Economy fares include 1 carry-on bag and 1 checked bag up to
            23kg. Business Class passengers receive 2 checked bags at no extra
            cost.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does TAP Portugal fly direct from the USA to Europe?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes. TAP operates nonstop flights from New York, Miami, Boston,
            San Francisco, and other U.S. cities to Lisbon and Porto.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How does TAP’s Miles&Go loyalty program work?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: TAP’s <strong>Miles&Go</strong> lets you earn miles on flights,
            upgrades, and partner airlines, making travel more rewarding.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How do I book TAP Portugal flights right now?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Call our dedicated TAP Portugal desk at{" "}
            <a href={`tel:${phoneNumber}`} className="text-green-600 underline">
              {phoneNumber}
            </a>{" "}
            for 24/7 booking assistance, upgrades, and special deals.
          </p>
        </div>
      </section>
    </>
  );
};

export default TAPPortugalAirlinesContent;

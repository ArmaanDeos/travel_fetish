import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const SouthwestAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Friendly, Fly Flexible — Book Southwest Airlines Flights & Save
          More!
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>Southwest Airlines</strong>, America’s
          customer-favorite carrier known for warm hospitality, generous
          policies, and smart value across thousands of domestic and select
          international routes. Southwest has built a reputation on making air
          travel simpler and friendlier — no change fees on Wanna Get Away
          fares, two free checked bags, and a boarding-first-come-first-seated
          approach that keeps things straightforward.
          <br />
          <br />
          Whether you’re planning a coast-to-coast family vacation, a quick
          business hop, or a long weekend with friends, Southwest blends
          affordability with consistent onboard service and convenient
          frequencies. From short regional hops to cross-country flights and
          seasonal international service, Southwest connects communities with a
          dependable network and customer-focused policies that help travelers
          feel comfortable and in control.
          <br />
          <br />
          This guide mirrors the layout you’re used to — packed with practical
          information on cabins, baggage, top routes between the U.S. and nearby
          international markets, flexibility policies, and frequently asked
          questions. When you’re ready to get the best fare or tailor a
          multi-city plan, call our Southwest specialists at{" "}
          <a href={`tel:${phoneNumber}`} className="text-[#304CB2] underline">
            {phoneNumber}
          </a>{" "}
          for personalized assistance 24/7.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Southwest */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Southwest Airlines? Simple Rules, Big Value.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Southwest stands out by focusing on what matters most to everyday
              travelers: clear policies, frequent schedules on high-demand
              domestic routes, and real savings. Key differentiators include{" "}
              <strong>two free checked bags</strong>,{" "}
              <strong>no change fees</strong> (fare difference may apply), and a
              flexible rewards program that rewards loyalty without blackout
              restrictions. The airline’s customer-centric approach—friendly
              crews, efficient boarding, and straightforward fare families—makes
              travel less stressful and often more affordable than competitors,
              especially for families and groups.
              <br />
              <br />
              Southwest operates a largely point-to-point network that reduces
              connection times for many itineraries, and its high-frequency
              model on major domestic routes gives travelers more choices across
              the calendar. Add generous boarding and baggage policies, and you
              have an airline that’s built for real people who value simplicity
              and predictability.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book? Call Our Southwest Airlines Desk Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-[#304CB2]">
                {phoneNumber}
              </a>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Our Southwest experts know the product inside-out — best days to
              travel, connection strategies for multi-city plans, family seating
              tips, and how to use Rapid Rewards miles to their fullest. Give us
              your travel dates and preferences and we’ll build a smart,
              budget-friendly itinerary.
            </p>
          </div>

          {/* Southwest Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Travelers Prefer Southwest: Core Advantages
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Two Free Checked Bags:</strong> A major savings point
                  for families and travelers carrying sports equipment, luggage
                  for longer trips, or group gear — no per-bag fees for the
                  first two checked pieces within policy limits.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>No Change Fees:</strong> Change your travel plans
                  without the sting of a change fee — you only pay any
                  difference in fare if the new flight costs more. That
                  flexibility is a huge advantage for business travelers and
                  families with shifting schedules.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Simple Fare Families:</strong> Wanna Get Away,
                  Anytime, and Business Select make it easy to choose the level
                  of flexibility and perks you want — from the lowest fares to
                  priority boarding and refundable options.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Rapid Rewards Loyalty Program:</strong> Earn points
                  easily and redeem flights with no blackout dates on
                  available-seat inventory — ideal for frequent domestic
                  travelers who want transparent value from their loyalty.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span>
                  <strong>Extensive U.S. Network:</strong> Southwest serves
                  hundreds of routes across the U.S., plus select destinations
                  in Mexico, Central America, the Caribbean, and as of recent
                  years, more limited international service. Frequent flights on
                  key city pairs increase the chance of a convenient schedule.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Cabins & Experience */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Onboard Experience: What to Expect on Southwest
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Southwest keeps the onboard experience friendly and efficient. The
            airline operates a single-cabin configuration across most aircraft,
            focused on maximizing legroom and comfort for short- and medium-haul
            trips. While there are no enclosed premium cabins, perks are built
            into fare classes and optional upgrades.
            <br />
            <br />
            <strong>Business Select</strong> passengers enjoy priority boarding
            and added Rapid Rewards points, while{" "}
            <strong>Wanna Get Away</strong> fares offer the most attractive
            price for leisure travelers who travel light and book early.
            Onboard, you’ll find complimentary non-alcoholic beverages and a
            selection of snacks for purchase on longer flights; many aircraft
            offer Wi-Fi for purchase and free streaming entertainment through
            the Southwest app.
            <br />
            <br />
            Southwest’s lively crew culture — friendly, helpful, and often
            humorous — helps make travel feel personal. Families especially
            appreciate Southwest’s attitude and policies that reduce surprise
            fees and help trips stay on budget.
          </p>
        </div>

        {/* Popular USA & Nearby International Routes */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Popular Southwest Routes & Travel Ideas
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Southwest’s dense U.S. network makes it a top choice for domestic
            travel. The airline also has meaningful service into Mexico, the
            Caribbean, and Central America — perfect for weekend escapes. Below
            are common route types and sample itineraries travelers book most
            often.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">
                Coast-to-Coast
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Los Angeles (LAX) → New York (LGA)</strong> — high
                    frequency service for leisure and business travelers.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>
                      San Francisco (SFO) → Baltimore/Washington (BWI)
                    </strong>{" "}
                    — great West Coast to East Coast connections.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Seattle (SEA) → Denver (DEN)</strong> — popular for
                    outdoor and ski travelers.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">Sun & Sand</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Chicago (MDW) → Cancun (CUN)</strong> — ideal for
                    family beach vacations.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Denver (DEN) → Los Cabos (SJD)</strong> — popular
                    for quick escapes and long weekends.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Dallas (DAL) → Orlando (MCO)</strong> — perfect for
                    theme park getaways.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            Looking for multi-city or roundtrip pricing comparisons? Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#304CB2] underline">
              {phoneNumber}
            </a>{" "}
            and our agents will run options across dates and hubs to get the
            most value from Rapid Rewards and the best schedule for your needs.
          </p>
        </div>

        {/* Booking Confidence */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book with Confidence — Tools & Tips
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Use Southwest’s intuitive site and app to search fares, manage
            bookings, and check-in 24 hours before departure. If you prefer
            human support for complex routes, group bookings, or Rapid Rewards
            redemptions, our travel desk can help you evaluate dates, seat
            options, and fare buckets to maximize value.
            <br />
            <br />
            Pro tips: book early for peak holiday windows, compare Business
            Select when priority boarding and refundable benefits matter, and
            consider midweek travel for lower fares. Families should take
            advantage of the two free checked bags and plan boarding
            strategies—arrive early if you prefer earlier boarding positions.
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Frequently Asked Questions
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does Southwest allow two free checked bags?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes — Southwest’s baggage policy includes two free checked bags
            per ticketed customer, subject to size and weight limits. This can
            save families and long-trip travelers a substantial amount compared
            with carriers that charge per bag.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Are there fees to change my Southwest flight?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Southwest does not charge change fees for ticket modifications.
            You may need to pay the difference if the new flight’s fare is
            higher, or receive travel credit if the new fare is lower depending
            on the ticket type.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is Rapid Rewards and how do I redeem points?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Rapid Rewards is Southwest’s loyalty program. Points are earned
            based on fare and member status and can be redeemed for Wanna Get
            Away fares and other rewards. There are no blackout dates — awards
            are available on any seat with an available fare.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How can I get the best price on Southwest?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Book early for peak travel, be flexible with dates, and compare
            midweek departures. Using Rapid Rewards points for off-peak dates
            can also yield excellent value. If you’d like help, call{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#304CB2] underline">
              {phoneNumber}
            </a>{" "}
            and we’ll search multiple date combinations to find the best option.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How do I secure an earlier boarding position?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Consider Business Select for guaranteed A1–A15 boarding, check-in
            exactly 24 hours before departure to improve your boarding position,
            or use EarlyBird Check-In (a paid service) which automates earlier
            check-in for you.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How do I book Southwest flights right now?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: For 24/7 booking assistance, group travel, or Rapid Rewards help,
            call our Southwest desk at{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#304CB2] underline">
              {phoneNumber}
            </a>
            . Our agents will compare schedules, fares, and loyalty options to
            build the best plan for your trip.
          </p>
        </div>
      </section>
    </>
  );
};

export default SouthwestAirlinesContent;

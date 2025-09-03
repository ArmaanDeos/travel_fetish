import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const AlaskaAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly the West Coast and Beyond — Book Alaska Airlines Flights & Travel
          Smarter.
        </h1>
        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome to <strong>Alaska Airlines</strong> — the carrier that began
          as a regional favorite and grew into one of the most respected U.S.
          airlines for West Coast travel, transcontinental convenience, and
          friendly, reliable service. Built around a hub in{" "}
          <strong>Seattle-Tacoma International Airport (SEA)</strong>, Alaska
          connects passengers to hundreds of destinations across North America,
          Hawaii, Mexico, Central America, and seasonal leisure routes.
          <br />
          <br />
          Whether you’re planning a short hop along the Pacific coast, a
          business trip from San Francisco to New York, or a family getaway to
          Hawaii, Alaska provides a mix of value, comfort, and practical perks
          that savvy travelers appreciate. From streamlined check-in to
          efficient connections and a loyalty program with meaningful benefits,
          Alaska makes modern air travel feel effortless.
          <br />
          <br />
          This page is your one-stop resource for everything Alaska Airlines:
          cabin options, loyalty details, baggage rules, top routes, onboard
          features, and useful tips to make travel with Alaska simple and
          enjoyable. When you’re ready to book or want tailored help planning a
          complex itinerary, call our Alaska Airlines specialists at{" "}
          <a href={`tel:${phoneNumber}`} className="text-[#004B87] underline">
            {phoneNumber}
          </a>
          . Our agents at TravelFetish are available 24/7 to secure the best
          flights and craft the perfect itinerary for your needs.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Alaska */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Alaska Airlines? West Coast Roots, National Reach.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Alaska Airlines has long been prized for its strong West Coast
              network, straightforward fares, and customer-focused approach.
              Passengers choose Alaska for a combination of{" "}
              <strong>punctual schedules</strong>,{" "}
              <strong>friendly service</strong>, and practical onboard
              amenities. The airline operates a modern fleet optimized for
              comfort and efficiency on both short-haul and transcontinental
              routes.
              <br />
              <br />
              Alaska is also known for awarding miles in ways frequent flyers
              value — their Mileage Plan program offers creative partnerships,
              generous redemption options, and the flexibility to earn and use
              miles on a broad set of partner airlines. Whether you fly for
              work, family, or leisure, Alaska’s blend of value and quality
              provides an appealing alternative to the bigger national carriers.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Fly? Call Our Alaska Airlines Booking Desk Now:{" "}
              <a href={`tel:${phoneNumber}`} className="text-[#004B87]">
                {phoneNumber}
              </a>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Want a friendly agent to compare dates, seats, and fare classes?
              Our TravelFetish team specializes in Alaska routings: we’ll check
              the best connection windows at SEA, confirm Premium Class
              availability, and secure the right fare for your trip — fast and
              secure.
            </p>
          </div>

          {/* Alaska Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The Alaska Advantage: What Makes Travelers Choose Alaska
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Extensive West Coast Network:</strong> Alaska connects
                  major gateway cities — <strong>Seattle</strong>,{" "}
                  <strong>San Francisco</strong>, <strong>Los Angeles</strong>,{" "}
                  <strong>Portland</strong>, and <strong>San Diego</strong> —
                  with frequent flights and attractive schedules for both
                  business and leisure travelers.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Friendly, Reliable Service:</strong> Known for warm
                  onboard crews and operational reliability, Alaska prioritizes
                  punctuality and straightforward customer care — the small
                  touches that matter on every trip.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Premium & Main Cabin Options:</strong> From{" "}
                  <strong>Premium Class</strong> with extra legroom and elevated
                  snacks to comfortable Main Cabin service, Alaska offers cabin
                  choices that meet different budgets and needs.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Mileage Plan Loyalty Program:</strong> Alaska’s
                  Mileage Plan remains one of the most highly rated U.S.
                  frequent flyer programs with flexible award routing, valuable
                  partner redemptions, and status benefits that matter.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Convenient Hub at Seattle (SEA):</strong> Alaska’s hub
                  is optimized for efficient connections across the Americas,
                  offering easy links to Canada, Mexico, and Hawaii alongside
                  domestic U.S. routes.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Cabins & Experience */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Cabin Options & Onboard Experience: Main Cabin, Premium Class,
            First-Class Feel
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong>Main Cabin</strong> is designed for everyday value:
            ergonomic seats, complimentary snacks on many flights, and free
            messaging and entertainment on supported aircraft. Alaska’s inflight
            experience focuses on comfort and reliability rather than frills,
            which many passengers appreciate for short and medium-haul trips.
            <br />
            <br />
            <strong>Premium Class</strong> provides extra legroom, priority
            boarding, and an upgraded snack service—perfect for travelers who
            want more space and a bit of pampering without the full cost of
            Business. On long-haul domestic transcon routes and select
            international services, Premium Class offers a noticeably more
            comfortable trip.
            <br />
            <br />
            Alaska’s inflight entertainment is accessible via the Alaska app on
            many planes; complimentary messaging and Wi-Fi options keep you
            productive and connected. The airline also partners with local and
            national brands to provide a pleasant, regionally inspired onboard
            service.
          </p>
        </div>

        {/* Popular Routes & Hubs */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Popular Alaska Airlines Routes & Hub Connections
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Alaska’s route map emphasizes the West Coast, Pacific routes, and
            high-frequency connections between key business and leisure markets.
            Seattle (SEA) serves as the central hub, with strong services to the
            rest of the U.S., Canada, Mexico, and Hawaii. Below are commonly
            booked routes that highlight Alaska’s strengths.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">West Coast</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Seattle (SEA) → San Francisco (SFO)</strong> — high
                    frequency for business travelers and tech sector commutes.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Los Angeles (LAX) → Portland (PDX)</strong> — ideal
                    for West Coast leisure and weekend escapes.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>San Diego (SAN) → Seattle (SEA)</strong> — perfect
                    for seasonal travel and multi-city West Coast itineraries.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">
                Beyond the Coast
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>San Francisco (SFO) → New York (JFK/EWR)</strong> —
                    transcontinental services that connect tech and finance
                    hubs.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Seattle (SEA) → Honolulu (HNL)</strong> — frequent
                    Hawaii flights that are popular for leisure travel.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Seattle (SEA) → Anchorage (ANC)</strong> — gateway
                    flights for Alaska travel and adventure seekers.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            Need help selecting flights, checking Premium Class availability, or
            combining Alaska with partner airlines? Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#004B87] underline">
              {phoneNumber}
            </a>{" "}
            and our TravelFetish experts will build the best itinerary for your
            schedule and budget.
          </p>
        </div>

        {/* Loyalty & Mileage Plan */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Mileage Plan: Earn, Redeem & Travel Like a Pro
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Alaska’s <strong>Mileage Plan</strong> continues to be one of the
            most flexible and traveler-friendly programs in the U.S. You can
            earn miles on Alaska-operated flights, a broad roster of global
            partners, and even everyday partners like hotel chains and car
            rentals. Miles are generally redeemable for award flights, upgrades,
            and partner-operated itineraries — often with great redemption value
            for transpacific and partner awards.
            <br />
            <br />
            Elite members enjoy prioritized services such as boarding, lounge
            access on qualifying fares, complimentary upgrades when available,
            and bonus earning rates. TravelFetish can help you maximize miles
            and status by advising on partner redemptions and the most efficient
            ways to reach your travel goals.
          </p>
        </div>

        {/* Baggage, Seating & Policies */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Baggage, Seating & Useful Travel Policies
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Alaska’s baggage allowance varies by route and fare type. Main Cabin
            fares commonly include a standard carry-on; checked baggage
            allowances differ between discounted and premium tickets. Premium
            cabins and elite members receive additional checked baggage weight
            and piece allowances. Always confirm the specific allowance for your
            booking at purchase or call us and we’ll verify it for you.
            <br />
            <br />
            Seat selection is straightforward: Main Cabin seats can be chosen at
            purchase, while Premium Class and other preferred seating may carry
            an additional fee depending on fare and availability. Alaska also
            supports many families and travelers requiring special assistance —
            request help during booking or call our agents at{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#004B87] underline">
              {phoneNumber}
            </a>
            .
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Frequently Asked Questions
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is the best time to book Alaska Airlines flights?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: For the best fares, search early for peak travel seasons
            (holidays and summer) and compare midweek departures which often
            cost less. Alaska frequently posts fare sales and targeted discounts
            — if your dates are flexible, call TravelFetish at{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#004B87] underline">
              {phoneNumber}
            </a>{" "}
            and we’ll scan options across nearby dates.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is Alaska Airlines’ baggage policy?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Carry-on allowances are standard for most fares; checked baggage
            policies depend on fare type and route. Premium cabin tickets and
            elite members receive larger allowances. When booking, we’ll confirm
            the exact allowance for your ticket and help add extra baggage if
            needed.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does Alaska fly to Hawaii and Alaska (the state)?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes — Alaska offers frequent flights to Hawaii from West Coast
            gateways and maintains strong service to the state of Alaska,
            including Anchorage and other key destinations. Our TravelFetish
            agents can help coordinate multi-leg itineraries that include
            Alaska’s destinations or Hawaiian vacations.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How does Mileage Plan work and how can I redeem miles?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Mileage Plan allows members to earn miles on Alaska flights and a
            wide range of partners. Miles can be redeemed for award travel,
            upgrades, and partner routes. TravelFetish will help you identify
            the best redemptions and route combinations to get the most value
            from your miles.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How do I book Alaska Airlines flights right now?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Call TravelFetish’s Alaska Airlines desk for personalized,
            real-time assistance:{" "}
            <a href={`tel:${phoneNumber}`} className="text-[#004B87] underline">
              {phoneNumber}
            </a>
            . We’ll compare fares, review cabin and seating options, add extra
            services, and issue tickets securely — 24/7.
          </p>
        </div>
      </section>
    </>
  );
};

export default AlaskaAirlinesContent;

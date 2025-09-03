import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const EthiopianAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Discover Africa and Beyond — Book Ethiopian Airlines Flights & Explore
          the World.
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard <strong>Ethiopian Airlines</strong>, the flag carrier
          of Ethiopia and one of the most connected airlines on the African
          continent. With its global hub at
          <strong> Addis Ababa Bole International Airport (ADD)</strong>,
          Ethiopian serves an expansive network across{" "}
          <strong>
            Africa, Europe, the Middle East, Asia, and the Americas
          </strong>
          . The airline is known for its efficient African connectivity, modern
          fuel-efficient aircraft, and warm hospitality that blends contemporary
          service with Ethiopian culture.
          <br />
          <br />
          Whether you’re planning an <strong>East African safari</strong>, a{" "}
          <strong>business trip to Nairobi or Johannesburg</strong>, a{" "}
          <strong>heritage journey to Addis Ababa</strong>, or a seamless
          connection to <strong>Europe and the USA</strong>, Ethiopian Airlines
          makes global travel smooth and rewarding. From simple one-way tickets
          to
          <strong> multi-city itineraries</strong> that combine Africa and
          Europe, you can design a trip that matches your schedule, comfort
          preferences, and budget—then count on Ethiopian’s reliable operations
          to get you there comfortably.
          <br />
          <br />
          This comprehensive guide is your all-in-one resource for booking
          Ethiopian Airlines. Explore cabins, baggage, popular routes, stopover
          possibilities in Addis Ababa, and answers to the most common questions
          travelers ask. When you’re ready to book or need expert help tailoring
          complex itineraries, call our dedicated booking desk at{" "}
          <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
            {phoneNumber}
          </a>
          . We’re here 24/7 to help you fly smarter.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Ethiopian */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Ethiopian Airlines? Your Gateway to Africa—Perfected.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Ethiopian Airlines is widely recognized for providing{" "}
              <strong>reliable, convenient, and value-packed</strong>{" "}
              connections, especially for journeys that include Africa. As a
              proud member of the <strong>Star Alliance</strong>, it offers
              seamless interline connections with dozens of partner airlines,
              convenient through-checked baggage, and reciprocal benefits for
              eligible elite customers. The airline’s fleet features the{" "}
              <strong>Airbus A350</strong> and{" "}
              <strong>Boeing 787 Dreamliner</strong> on many long-haul routes,
              delivering lower cabin altitude, better humidity, and larger
              windows—comfort benefits frequent flyers truly notice.
              <br />
              <br />
              Travelers appreciate Ethiopian’s balance of{" "}
              <strong>competitive fares</strong>,
              <strong> solid on-time performance</strong>, and{" "}
              <strong>customer-friendly policies</strong>. Whether you’re flying
              Economy or settling into the{" "}
              <strong>Cloud Nine Business Class</strong>
              cabin for a lie-flat sleep, the airline focuses on comfort,
              regional cuisine, and warm service. Add optional{" "}
              <strong>stopovers in Addis Ababa</strong> for a cultural
              break—think coffee ceremonies, museums, local cuisine—and your
              journey becomes an experience instead of just a transfer.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Take Off? Call Our Dedicated Ethiopian Airlines Booking
              Team Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Speak with a real travel expert who understands African routings,
              connection times in Addis Ababa, and alliance redemption options.
              We can help you compare dates, optimize stopovers, and choose
              cabins that fit your budget and comfort goals—then issue the
              tickets securely, fast.
            </p>
          </div>

          {/* Ethiopian Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Fly Better with Ethiopian: Key Advantages for Global Travelers
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Powerful African Network:</strong> Ethiopian offers
                  one of the most extensive intra-Africa schedules, making it
                  easy to connect from the USA and Europe to{" "}
                  <em>
                    Nairobi, Kilimanjaro, Zanzibar, Dar es Salaam, Mombasa,
                    Entebbe, Kigali, Bujumbura, Maputo, Harare, Lusaka, Victoria
                    Falls, Windhoek, Cape Town, Johannesburg, Accra
                  </em>{" "}
                  and more—often with <strong>single-hub</strong> efficiency via
                  ADD.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Modern Long-Haul Comfort:</strong> Many long-haul
                  flights are operated by
                  <strong> Boeing 787s</strong> and{" "}
                  <strong>Airbus A350s</strong>, offering quieter cabins,
                  improved air quality, and spacious overhead bins. Business
                  Class (Cloud Nine) features lie-flat seating on most flagship
                  routes, priority services, and premium dining.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Star Alliance Benefits:</strong> Enjoy connection
                  options and mileage earning/redemption across member carriers.
                  Elite members can access select lounges and priority perks
                  when flying eligible fares.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>ShebaMiles Loyalty Program:</strong> Earn miles on
                  Ethiopian and partners, then redeem for flights, upgrades, and
                  extra benefits. Family pooling and frequent promotions help
                  you stretch miles further.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Flexible Fare Options:</strong> Choose from saver
                  Economy deals, change-friendly fares, or upgrade-ready tickets
                  in Cloud Nine. Many fares include at least one checked bag;
                  premium cabins typically include additional allowances (exact
                  policy varies by route/fare—confirm when booking).
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Cabins & Experience */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Cabins & Experience: Economy Comfort and Cloud Nine Business Class
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong>Economy Class</strong> on Ethiopian delivers excellent
            value, with ergonomic seating, individual or shared screens
            depending on aircraft, and thoughtfully curated entertainment.
            Expect a blend of <strong>regional Ethiopian dishes</strong> and
            international options, along with warm service. On long-haul
            flights, amenities typically include pillows, blankets, and
            beverages; special meals can be requested in advance.
            <br />
            <br />
            <strong>Cloud Nine (Business Class)</strong> elevates the journey
            with priority check-in, fast-track security where available,
            increased baggage allowance, lounge access at eligible airports, and{" "}
            <strong>lie-flat seats</strong> on most flagship routes. The onboard
            dining draws from Ethiopian culinary heritage—think injera and
            flavorful stews—alongside premium international selections. Pair it
            with thoughtfully curated beverages for a relaxed, restorative
            flight.
            <br />
            <br />
            Families, leisure groups, and corporate travelers alike benefit from
            Ethiopian’s practical touches: <strong>
              through-checked bags
            </strong>{" "}
            on many interline tickets, sensible connection times in Addis Ababa,
            and friendly ground staff who understand the nuances of African
            travel.
          </p>
        </div>

        {/* Popular USA & Europe Routes Section */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Popular Ethiopian Airlines Routes from the USA & Europe
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Planning an Africa itinerary from North America or Europe is
            straightforward with Ethiopian’s hub-and-spoke model via Addis
            Ababa. Below are example journeys travelers love for safaris,
            beaches, heritage exploration, or business travel. These sample
            routings illustrate the possibilities; exact schedules and aircraft
            can vary by season.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-md sm:text-lg font-semibold">From the USA</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Washington, D.C. (IAD) → Addis Ababa (ADD)</strong>{" "}
                    with quick onward connections to{" "}
                    <em>Nairobi, Kilimanjaro, Zanzibar, Dar es Salaam</em> and
                    the Horn of Africa. A favorite for East Africa safaris.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>New York (JFK) → Addis Ababa (ADD)</strong>, then
                    onward to <em>Johannesburg, Cape Town, Harare, Lusaka</em>{" "}
                    and more. Ideal for Southern Africa loops.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Chicago (ORD) → Addis Ababa (ADD)</strong> serving
                    both business and leisure travelers with convenient Africa
                    connections.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Atlanta (ATL) → Addis Ababa (ADD)</strong> with
                    links across East, West, and Southern Africa—great for
                    multi-country itineraries.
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
                    <strong>London (LHR) → Addis Ababa (ADD)</strong> to{" "}
                    <em>Entebbe, Kigali, Zanzibar, Kilimanjaro</em> and coastal
                    Tanzania—popular with adventure travelers.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Paris (CDG) → Addis Ababa (ADD)</strong> with
                    connections to <em>Maputo, Windhoek, Victoria Falls</em> and
                    regional business hubs.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>Frankfurt (FRA) → Addis Ababa (ADD)</strong>, a
                    strong choice for German-based travelers heading into East
                    and Southern Africa.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowBigRight className="w-5 h-5 mt-0.5" />
                  <span>
                    <strong>
                      Rome (FCO) / Milan (MXP) → Addis Ababa (ADD)
                    </strong>{" "}
                    to Ethiopia, Kenya, Tanzania, South Africa, and beyond—pair
                    with a stopover for cuisine and culture.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            Want help comparing schedules, aircraft, and cabin layouts for your
            dates? Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>{" "}
            and we’ll build the best option for your timing and budget.
          </p>
        </div>

        {/* Stopover & Addis Tips */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Make the Most of Addis Ababa: Smart Stopovers & Smooth Connections
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            One reason travelers choose Ethiopian Airlines is the chance to
            explore Addis Ababa on the way to Africa’s bucket-list destinations.
            Depending on your itinerary and visa requirements, you can consider
            a <strong>stopover</strong> to experience Ethiopian coffee culture,
            museums like the National Museum of Ethiopia, and local cuisine.
            Even if you prefer a quick transfer, ADD’s hub is designed for
            efficient international connections, with staff accustomed to
            guiding guests between gates and assisting with families and elderly
            passengers.
            <br />
            <br />
            Our advisors can help plan connection times that feel comfortable
            for your group, taking into account inbound delay buffers, terminal
            layout, and your preference for either a brisk transfer or a relaxed
            break. Call{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>{" "}
            to fine-tune your connection or add a short exploration of Addis to
            your ticket.
          </p>
        </div>

        {/* Booking Confidence */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your Ethiopian Airlines Flights with Confidence
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            With Ethiopian, finding the right fare is straightforward. Choose
            from <strong>value Economy deals</strong>, flexible fares with
            easier changes, or <strong>Cloud Nine</strong> for elevated comfort
            and productivity. Use our intuitive tools to browse dates, compare
            journey times, and review baggage inclusions. If you’re piecing
            together a multi-country African adventure—or need to align several
            travelers from different cities—our experts will craft a coherent
            itinerary and provide clear guidance on visas, health formalities,
            and recommended connection times.
            <br />
            <br />
            For hands-on assistance, call{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>
            . We’ll price-match competitively where possible, walk you through
            cabin choices, and issue tickets securely.
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Frequently Asked Questions
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is the best time to book an Ethiopian Airlines flight?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: For popular seasons—safaris, holidays, and summer travel—start
            looking a few months ahead to lock in lower fares and preferred
            cabins. Ethiopian occasionally runs promotions, and midweek
            departures can price better than peak weekends. If your dates are
            fixed or you’re coordinating a group, call{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>{" "}
            and we’ll monitor options across nearby dates and gateways.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is Ethiopian’s baggage allowance?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Many Ethiopian fares include at least one checked bag in Economy,
            with increased allowances for Cloud Nine Business Class and select
            premium fares. Allowances vary by route and ticket type, so it’s
            best to confirm the exact policy at booking. We’ll review your fare
            class and ensure you have clarity on cabin and checked baggage
            before purchase.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Does Ethiopian Airlines offer direct flights between the
            USA/Europe and Africa?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Ethiopian operates long-haul flights to/from multiple U.S. and
            European gateways, with seamless onward connections across Africa
            through Addis Ababa. Depending on the city pair and season, you may
            find nonstop or one-stop options. We’ll help you compare schedules,
            aircraft, and connection times to fit your plans.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: What is ShebaMiles and how do I use it?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: <strong>ShebaMiles</strong> is Ethiopian’s frequent flyer
            program. Members earn miles on eligible Ethiopian flights and
            partner airlines, then redeem for flights, upgrades, and more. If
            you’re a frequent traveler—or planning a big multi-city trip—ask us
            how to maximize mileage accrual and tailor your booking class for
            future redemptions.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: Can I plan a stopover in Addis Ababa?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: In many cases, yes—subject to your nationality’s visa
            requirements and schedule preferences. A short stay can transform a
            simple transfer into a memorable cultural experience. We’ll advise
            on connection windows, lodging ideas near Bole, and how to structure
            the ticket to keep costs efficient.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q: How can I contact Ethiopian Airlines booking support right now?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: For direct, personalized assistance—fares, upgrades, special
            meals, seating, or complex multi-city routes—call our dedicated desk
            at{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>
            . We’re available <strong>24/7</strong> to help you secure the best
            flight plan.
          </p>
        </div>
      </section>
    </>
  );
};

export default EthiopianAirlinesContent;

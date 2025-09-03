import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const AirFranceContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Book Air France Flights – Experience Premium Comfort, Global
          Destinations, and Seamless Travel
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome to Air France, where your journey begins with world-class
          service and unforgettable experiences. For decades, Air France has
          connected millions of travelers to destinations across Europe, Asia,
          Africa, the Americas, and beyond. With a proud legacy of excellence,
          innovation, and French hospitality, we make every trip more than just
          a flight — it’s a journey designed to inspire, relax, and deliver
          comfort at every step.
          <br />
          Whether you’re planning a last-minute business trip, a family
          vacation, or a romantic getaway, Air France is committed to providing
          a smooth and stress-free booking experience. From premium in-flight
          services and award-winning cuisine to competitive fares and unmatched
          connectivity, our goal is to make your travel extraordinary from start
          to finish.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Air France */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Choose Air France? A Commitment to Excellence.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              At Air France, we understand that booking flights isn’t just about
              reaching your destination — it’s about creating meaningful
              experiences along the way. Our mission is to make your travel as
              seamless as possible by combining personalized service,
              cutting-edge technology, and exceptional value. Whether you’re
              flying economy, business, or first class, we prioritize your
              comfort, safety, and convenience above everything else.
              <br />
              For travelers with complex itineraries — including multi-city
              journeys, special seating requests, or large group bookings — our
              dedicated team of experts is here to assist you. No automated
              responses, no endless wait times — just real people who care about
              your travel plans.
            </p>
          </div>

          {/* Call-to-Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Book? Speak Directly with Our Air France Travel Experts:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Air France Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The Air France Advantage:
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Global Connectivity:</strong> Air France connects you
                  to over 200 destinations worldwide. From the vibrant streets
                  of Paris and Amsterdam to the stunning beaches of the
                  Caribbean and the bustling cities of Asia, we offer an
                  extensive network that makes the world more accessible than
                  ever.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Premium Travel Classes:</strong> Choose from Economy,
                  Premium Economy, Business, and La Première First Class — each
                  designed with your comfort in mind. From spacious seating and
                  gourmet dining to personalized services, Air France ensures
                  that every traveler experiences luxury tailored to their
                  preferences.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>French Culinary Excellence:</strong> Elevate your
                  dining experience at 35,000 feet. Air France’s curated menu,
                  designed by world-renowned chefs, blends authentic French
                  flavors with global inspiration, making every meal a memorable
                  part of your journey.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Allowance:</strong> Enjoy peace of
                  mind with flexible baggage policies. Most fares include
                  complimentary checked bags, and our online calculator makes it
                  easy to plan ahead. Need assistance? Our agents are just a
                  call away.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Flying Blue Loyalty Program:</strong> Earn and redeem
                  miles on every booking with Air France and our SkyTeam
                  partners. Enjoy exclusive upgrades, lounge access, and
                  priority services as you unlock more rewards every time you
                  fly.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Booking Support */}
        <div className="max-w-7xl mx-auto col-span-1 mt-8">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Your Journey, Simplified: Stress-Free Flight Booking
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Booking an Air France flight has never been easier. Use our
            intuitive search tool to explore the best fares, routes, and travel
            options based on your preferences. Whether you’re booking weeks in
            advance or searching for last-minute deals, our system ensures that
            you find flights perfectly suited to your schedule and budget.
            <br />
            For complex itineraries, international layovers, or multi-city
            travel plans, we recommend connecting directly with our Air France
            booking experts for personalized assistance.
            <br />
            <strong className="text-red-500">
              Need Help Booking? Call Now:{" "}
              <a href={`tel:${phoneNumber}`} className="underline">
                {phoneNumber}
              </a>
            </strong>
          </p>

          {/* Frequently Asked Questions */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions – Air France Flights
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is the best time to book an Air France flight?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: The earlier, the better. Booking 6–8 weeks in advance helps you
              secure the most competitive fares. However, our dynamic pricing
              ensures you can still find great offers closer to your departure
              date. Call us to check the latest deals and seasonal promotions.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How much baggage is included with Air France flights?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Most Air France tickets include at least one complimentary
              checked bag. Premium cabins and Flying Blue Elite members enjoy
              additional allowances. You can check your exact baggage policy
              during booking or by contacting our support team.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Can I change or cancel my Air France booking?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Yes. Air France offers flexible booking options for eligible
              fares, allowing changes and cancellations without hassle. For
              assistance, call our support team, and we’ll guide you through the
              process.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I contact Air France for flight reservations?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: For the quickest assistance, call us directly at{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              . Our team of travel experts is ready to help you with new
              bookings, itinerary modifications, upgrades, and last-minute
              reservations.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default AirFranceContent;

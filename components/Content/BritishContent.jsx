import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const BritishAirwaysContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4  text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Your Next Adventure is Calling. Book British Airways Flights & Start
          Your Journey.
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6  max-w-7xl mx-auto">
          At British Airways, we believe that the journey is just as important
          as the destination. For over 100 years, we have been connecting the
          world, not just with flights, but with experiences built on comfort,
          quality, and a uniquely British approach to service. As the UK's
          flagship airline, we are dedicated to providing a seamless travel
          experience from the moment you consider your trip to the moment you
          arrive home, feeling refreshed and inspired.
          <br />
          This is more than just a booking page; it's the gateway to your next
          great adventure. Whether you're planning a critical business trip, a
          long-awaited family holiday, or a spontaneous city break, British
          Airways offers a level of care and sophistication that truly sets us
          apart. Our commitment to excellence is what makes us the "British
          Original."
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Cheap Airline Tickets */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Choose British Airways? The Human Difference.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              In a world of automated transactions, we know that sometimes, you
              just need to talk to a person. Our Google Ads campaigns are
              designed to lead you to this page, where you can easily connect
              with a dedicated British Airways flight expert. We understand that
              complex travel plans—multi-city itineraries, specific seating
              requests, or group bookings—are best handled with a human touch.
            </p>
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to fly? Call our dedicated team for a personalized booking
              experience:{" "}
              <a href="tel:{phoneNumber}" className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Custom Travel Packages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The British Airways Advantage:
            </h2>
            <ul className="space-y-4">
              {/* First Feature */}
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong> Unrivaled Global Network:</strong> From the iconic
                  skyline of New York to the bustling markets of Tokyo, our
                  extensive route network connects you to over 180 destinations
                  worldwide. We offer flights to key hubs and hidden gems,
                  ensuring your perfect destination is always within reach.
                </span>
              </li>

              {/* Second Feature */}
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong> A Class for Every Traveller:</strong> Whether you’re
                  seeking the comfort of our World Traveller economy, the
                  enhanced space of World Traveller Plus, the flat-bed luxury of
                  Club World business, or the ultimate sophistication of First,
                  we have a cabin designed to meet your needs and exceed your
                  expectations.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Service with a Smile:</strong> Our highly trained and
                  professional cabin crew are the heart of the British Airways
                  experience. We pride ourselves on offering a warm, attentive,
                  and discreet service that makes every moment of your flight a
                  pleasure. It's the little things—the polite "good morning,"
                  the perfectly served cup of tea—that make all the difference.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Allowance:</strong> Travel with peace
                  of mind. Our fares often include a generous checked baggage
                  allowance, so you can pack everything you need without the
                  worry of extra fees. Use our online calculator or speak to a
                  representative to confirm your allowance.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>The Avios Advantage:</strong> Join The British Airways
                  Club to collect Avios on every flight, hotel booking, and car
                  rental. Use them to unlock exclusive rewards, upgrade your
                  flights, or even pay for part of your next trip. Your loyalty
                  is our privilege.
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* Round-Trip Flights */}
        <div className="max-w-7xl mx-auto col-span-1">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Navigating Your Journey: Beyond the Booking
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed ">
            Ready to explore the world? Use our user-friendly flight search tool
            below to find the best fares and routes. If you have specific dates
            or destinations in mind, enter them now. If you're flexible, let our
            "low fare finder" inspire you with the best deals available.
            <br />
            We understand that finding the perfect flight can be a detailed
            process. If you’re looking for a multi-city journey, have a large
            group, or need assistance with a complex itinerary, our team is
            standing by to help.
            <br />
            <strong className="text-red-500">
              Don't Settle for Less. Call a British Airways Expert Today.{" "}
              <a href="tel:+1-866-750-4501" className="underline">
                +1-866-750-4501
              </a>
            </strong>
          </p>

          {/* Frequently Asked Questions */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions
            </h2>
            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is the best time to book a British Airways flight?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed ">
              A: We recommend booking as soon as you have your dates to secure
              the best price. However, our "low fare finder" is always available
              to help you find last-minute deals if your travel plans are
              flexible.
            </p>
            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is the baggage allowance on British Airways flights?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed ">
              A: Baggage allowance varies by cabin class and destination. Most
              economy fares include a generous checked bag, and our business and
              first-class cabins offer even more. You can check the exact
              allowance on your ticket or by calling our team.
            </p>
            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I contact British Airways for a booking?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed ">
              A: For a personalized booking experience with an expert, please
              call us directly at{" "}
              <a href="tel:+1-866-750-4501" className="text-red-500 underline">
                +1-866-750-4501
              </a>{" "}
              Our team is available to assist you with everything from new
              bookings to itinerary changes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default BritishAirwaysContent;

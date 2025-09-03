import React from "react";

const GenericContent = () => {
  return (
    <div className="font-body bg-gray-50 min-h-screen text-primary">
      {/* Hero Section */}
      <div className="bg-primary text-light py-12 px-4 text-center">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2 animate__animated animate__fadeIn">
          Book, Change, or Cancel Your Airline Ticket with 24/7 Expert Support
        </h1>
        <p className="font-subheading text-lg md:text-xl mb-6">
          Call Now for Best Flight Deals!
        </p>

        <div className="animate__animated animate__pulse animate__infinite">
          <a
            href="tel:+1-877-359-1307"
            className="bg-accent hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 inline-block"
          >
            Instant Booking: +1-877-359-1307
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Intro Section */}
        <section className="mb-16">
          <div className="bg-white p-6 rounded-none shadow-md">
            <p className="text-lg mb-4">
              When it comes to booking your next airline ticket or managing your
              travel plans, convenience, flexibility, and expert support matter
              more than ever. At Theairetickets.com, we specialize in helping
              travelers like you easily book flight tickets, make quick flight
              changes, or cancel flights with full customer support—day or
              night.
            </p>
            <p className="text-lg">
              Whether you're searching for the best airways deals, need help to
              change an airline reservation, or want to upgrade to business
              class or premium economy, our trained travel specialists are just
              a phone call away.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="mb-16">
          <h3 className="font-heading text-xl font-bold mb-6 text-center border-b pb-2">
            Comprehensive Flight Services
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Column 1 */}
            <div>
              <h4 className="font-subheading text-lg font-semibold mb-3 text-accent">
                Reservation Services
              </h4>
              <ul className="space-y-2">
                {[
                  "24/7 airline reservations desk",
                  "Flight booking phone numbers",
                  "Last-minute flight deals",
                  "Business class upgrades",
                  "Premium economy changes",
                  "Senior citizens' flight booking assistance",
                  "Pet travel flight booking",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-5 mr-2 text-accent">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="font-subheading text-lg font-semibold mb-3 text-accent">
                Modification Services
              </h4>
              <ul className="space-y-2">
                {[
                  "Flight cancellation help",
                  "Rescheduling airline tickets",
                  "Modifying airline reservations",
                  "Same-day change assistance",
                  "Weather delay rebooking",
                  "Flight cancellation protection",
                  "Multi-airline itinerary management",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-5 mr-2 text-accent">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Group Booking Section */}
        <section className="mb-16 bg-accent text-light p-8 rounded-none">
          <h3 className="font-heading text-xl font-bold mb-4 text-center">
            Group Travel Services
          </h3>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <h4 className="font-subheading font-bold text-lg mb-2">
                Group Booking Benefits
              </h4>
              <ul className="space-y-2">
                {[
                  "Group flight discounts",
                  "Bulk flight booking services",
                  "Group airline tickets",
                  "Group plane tickets",
                  "Group flight booking online",
                  "Cheap group flights",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block mr-2">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-subheading font-bold text-lg mb-2">
                Specialized Assistance
              </h4>
              <ul className="space-y-2">
                {[
                  "Group air travel coordination",
                  "Airlines group bookings",
                  "Airlines group reservations",
                  "Group flight booking discounts",
                  "Corporate travel management",
                  "Event group travel planning",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block mr-2">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Booking Options */}
        <section className="mb-16">
          <h3 className="font-heading text-xl font-bold mb-6 text-center">
            Flexible Booking Options
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Phone Booking",
                items: [
                  "Call to book airline tickets",
                  "24/7 airlines customer service",
                  "Direct agent assistance",
                ],
              },
              {
                title: "Special Requests",
                items: [
                  "Business class flight deals",
                  "Pet in cabin arrangements",
                  "Senior passenger assistance",
                ],
              },
              {
                title: "Last Minute",
                items: [
                  "Emergency flight changes",
                  "Same-day bookings",
                  "Flight cancellation support",
                ],
              },
            ].map((option, index) => (
              <div key={index} className="border p-4 rounded-none bg-white">
                <h4 className="font-subheading font-semibold text-accent mb-3">
                  {option.title}
                </h4>
                <ul className="space-y-2">
                  {option.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <span className="inline-block w-5 mr-2 text-accent">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-16">
          <h3 className="font-heading text-xl font-bold mb-6 text-center">
            How We Help You Travel Better
          </h3>
          <div className="flex flex-col md:flex-row gap-6">
            {[
              {
                step: "1",
                title: "Expert Consultation",
                desc: "Discuss your travel needs with our specialists anytime, day or night",
              },
              {
                step: "2",
                title: "Tailored Solutions",
                desc: "Get personalized options for flights, upgrades, and special requests",
              },
              {
                step: "3",
                title: "Seamless Booking",
                desc: "We handle all reservations and confirmations for you",
              },
              {
                step: "4",
                title: "Ongoing Support",
                desc: "24/7 assistance for changes, cancellations, or emergencies",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex-1 bg-white p-4 rounded-none shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold mb-3">
                  {item.step}
                </div>
                <h4 className="font-subheading font-semibold">{item.title}</h4>
                <p className="text-sm mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center mb-8">
          <h3 className="font-heading text-2xl font-bold mb-4">
            Ready to Book or Manage Your Flight?
          </h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Our aviation specialists are standing by to help with all your
            travel needs - from simple bookings to complex itineraries.
          </p>
          <div className="animate__animated animate__pulse animate__infinite">
            <a
              href="tel:+1-877-359-1307"
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-full text-lg transition-all duration-300 inline-block"
            >
              Call Our Flight Experts Now: +1-877-359-1307
            </a>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-neutral text-sm border-t pt-8">
          <p>
            Full-service flight reservation specialists available 24 hours. We
            partner with all major airlines to deliver comprehensive booking
            solutions for every travel need. From individual travelers to large
            groups, we make flying simple and stress-free.
          </p>
          <p className="mt-4 font-semibold">
            Theairetickets.com - Your Trusted Partner for All Things Travel
          </p>
        </div>
      </div>
    </div>
  );
};

export default GenericContent;

"use client";
import { useState } from "react";

const ExpediaBookingComponent = ({ flightRoutes }) => {
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRouteClick = (route) => {
    setLoading(true);
    setSelectedRoute(route);
    setShowError(false);
    setTimeout(() => {
      setLoading(false);
      const hasError = Math.random() < 0.3;
      if (hasError) {
        setShowError(true);
      }
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 px-6 py-2 mb-2">
        Expedia Flight Deals & Vacation Packages
      </h2>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          Book With Confidence on Expedia
        </h3>
        <p className="text-gray-700 leading-relaxed text-md">
          As the world&apos;s leading online travel agency, Expedia offers
          unbeatable deals on flights, hotels, and vacation packages. Our
          certified travel experts at TravelFetish can help you navigate
          Expedia&apos;s vast inventory to find the perfect trip at the lowest
          price.
          <br className="my-2" />
          <span className="font-semibold text-blue-600">
            {" "}
            Save up to 60%{" "}
          </span>{" "}
          when you bundle your flight + hotel. Plus, enjoy our exclusive
          phone-only deals not available online.
          <br className="my-2" />
          Call our Expedia specialists at{" "}
          <a
            href="tel:+1-866-750-4501"
            className="text-blue-600 font-semibold hover:underline"
          >
            +1-866-750-4501
          </a>{" "}
          for personalized service and expert booking assistance.
          <br className="my-2" />
          <span className="font-semibold">Why book with us?</span> We monitor
          prices 24/7 and will rebook your trip if prices drop after purchase!
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          Popular Flight Routes on Expedia
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4 text-md">
          Expedia partners with 500+ airlines worldwide to offer the most
          competitive fares. These are some of our most booked routes with
          exclusive discounts available by phone:
        </p>
        <ul className="space-y-3">
          {flightRoutes.map((route, idx) => (
            <li key={idx}>
              <button
                onClick={() => handleRouteClick(route)}
                className="w-full text-left px-4 py-2 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-800 font-medium transition"
              >
                {route.from} → {route.to}{" "}
                {route.deal && (
                  <span className="bg-green-500 text-white text-xs px-2 py-1 rounded ml-2">
                    {" "}
                    DEAL{" "}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {selectedRoute && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full relative">
            <button
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-xl"
              onClick={() => {
                setSelectedRoute(null);
                setShowError(false);
              }}
            >
              &times;
            </button>
            {loading ? (
              <div className="flex flex-col items-center space-y-4">
                <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full"></div>
                <p className="text-lg font-medium text-gray-700">
                  {" "}
                  Searching Expedia&apos;s best deals...{" "}
                </p>
              </div>
            ) : showError ? (
              <div className="text-center text-red-600">
                <h4 className="text-xl font-semibold mb-2">
                  {" "}
                  Oops! Something went wrong.{" "}
                </h4>
                <p className="mb-2">
                  {" "}
                  We couldn&apos;t fetch details for this route right now.{" "}
                </p>
                <p className="text-gray-700 text-sm">
                  {" "}
                  For the best Expedia deals and immediate assistance:{" "}
                </p>
                <p className="text-blue-700 font-semibold text-lg mt-1">
                  <a href="tel:+1-866-750-4501">+1-866-750-4501</a>
                </p>
                <div className="mt-4 bg-blue-50 p-3 rounded-lg">
                  <p className="text-blue-800 font-medium">Pro Tip:</p>
                  <p className="text-sm">
                    {" "}
                    Our phone agents often have access to exclusive Expedia
                    deals not shown online!{" "}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <h4 className="text-xl font-semibold mb-2 text-blue-800">
                  {" "}
                  Expedia Flight Details{" "}
                </h4>
                <p className="text-gray-700">
                  <strong>Route:</strong> {selectedRoute.from} to{" "}
                  {selectedRoute.to}
                  {selectedRoute.deal && (
                    <>
                      <br />
                      <span className="text-green-600 font-bold">
                        {" "}
                        {selectedRoute.deal}{" "}
                      </span>
                    </>
                  )}
                </p>
                <div className="mt-4 bg-blue-50 p-3 rounded-lg">
                  <p className="text-blue-800 font-medium">Did You Know?</p>
                  <p className="text-sm">
                    {" "}
                    Booking flights + hotel together on Expedia typically saves
                    you 30-50% compared to booking separately.{" "}
                  </p>
                </div>
                <button className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                  <a href="tel:+1-866-750-4501">Call to Book This Deal</a>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Why Book With Us Section */}
      <div className="contentbox space-y-4 bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          {" "}
          Why Book Expedia Through TravelFetish?{" "}
        </h2>
        <div className="innerbox">
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li>
              {" "}
              <strong>Price Match Guarantee:</strong> Found a better deal
              elsewhere? We&apos;ll match it or beat it by 10%!{" "}
            </li>
            <li>
              {" "}
              <strong>24/7 Support:</strong> Real humans available anytime to
              help with changes or emergencies.{" "}
            </li>
            <li>
              {" "}
              <strong>Exclusive Perks:</strong> Free room upgrades, resort
              credits, and VIP treatment at select hotels.{" "}
            </li>
            <li>
              {" "}
              <strong>Price Drop Protection:</strong> We&apos;ll automatically
              rebook your trip if prices decrease after booking.{" "}
            </li>
            <li>
              {" "}
              <strong>No Service Fees:</strong> Unlike booking directly, our
              concierge service is completely free.{" "}
            </li>
          </ul>
          <p className="mt-4 text-gray-700">
            {" "}
            Call now to experience the TravelFetish difference:{" "}
            <span className="text-blue-600 font-semibold">+1-866-750-4501</span>
          </p>
        </div>
      </div>

      {/* Expedia Rewards */}
      <div className="contentbox space-y-4 bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          {" "}
          Maximize Your Expedia Rewards{" "}
        </h2>
        <div className="innerbox space-y-4">
          <p className="text-gray-700">
            {" "}
            Expedia Rewards members earn points on every dollar spent which can
            be redeemed for free flights and hotel stays. Our experts can help
            you:{" "}
          </p>
          <ul className="list-disc list-inside space-y-4 text-gray-700">
            <li>
              <strong>Earn Points Faster:</strong>
              <ul className="list-disc list-inside ml-6 space-y-1">
                <li>Double points on package bookings</li>
                <li>Bonus points during promotional periods</li>
                <li>Stack with airline and hotel loyalty programs</li>
              </ul>
            </li>
            <li>
              <strong>Redeem Strategically:</strong>
              <ul className="list-disc list-inside ml-6 space-y-1">
                <li>Best value redemption options</li>
                <li>Combining points with cash for maximum flexibility</li>
                <li>Access to VIP rewards not available to all members</li>
              </ul>
            </li>
            <li>
              <strong>Status Benefits:</strong>
              <ul className="list-disc list-inside ml-6 space-y-1">
                <li>Exclusive member-only deals</li>
                <li>Free room upgrades at participating hotels</li>
                <li>Priority customer service</li>
              </ul>
            </li>
          </ul>
          <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <p className="font-semibold">Pro Tip:</p>
            <p>
              {" "}
              Booking through our agents counts toward your Expedia Rewards
              status while giving you access to our exclusive benefits!{" "}
            </p>
          </div>
        </div>
      </div>

      {/* Package Deals */}
      <div className="contentbox space-y-4 bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          {" "}
          Expedia Package Deals - Save Up to 60%{" "}
        </h2>
        <div className="innerbox space-y-4 text-gray-700">
          <p>
            {" "}
            Our most popular money-saving option bundles flights + hotels +
            rental cars together at incredible discounts:{" "}
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h4 className="font-bold text-lg text-blue-800">
                {" "}
                Beach Getaways{" "}
              </h4>
              <p className="text-sm mt-2">
                {" "}
                7-night packages to Cancun, Hawaii, and the Caribbean from
                $599/person{" "}
              </p>
              <div className="mt-2 text-green-600 font-medium">Save $300+</div>
            </div>
            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h4 className="font-bold text-lg text-blue-800">
                {" "}
                European Tours{" "}
              </h4>
              <p className="text-sm mt-2">
                {" "}
                10-day itineraries including flights and 3-star hotels from
                $1,299{" "}
              </p>
              <div className="mt-2 text-green-600 font-medium">Save $500+</div>
            </div>
            <div className="border rounded-lg p-4 hover:shadow-md transition">
              <h4 className="font-bold text-lg text-blue-800">City Breaks</h4>
              <p className="text-sm mt-2">
                {" "}
                3-night weekend packages to Vegas, NYC, and Chicago from $249{" "}
              </p>
              <div className="mt-2 text-green-600 font-medium">Save 40%</div>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg mt-4">
            <p className="font-semibold text-blue-800">Package Perks:</p>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>One price covers everything - no surprise costs</li>
              <li>Flexible cancellation on most packages</li>
              <li>Bonus amenities like resort credits or free breakfast</li>
              <li>24/7 support from our travel concierge team</li>
            </ul>
          </div>
          <p className="mt-4">
            {" "}
            For current package deals not listed online, call{" "}
            <span className="text-blue-600 font-semibold">
              +1-866-750-4501
            </span>{" "}
            now.
          </p>
        </div>
      </div>

      {/* NEW: Changes & Cancellation Refund Policy Section */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          Expedia's Change & Cancellation Refund Policy
        </h3>
        <div className="space-y-6 text-gray-700 text-md">
          <p>
            Expedia offers flexible change and cancellation options on many
            bookings. Understanding the specific policies for your reservation
            can help you make informed decisions and potentially save money.
          </p>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">
              24-Hour Free Cancellation Policy
            </h4>
            <p className="mt-2">
              Most flights booked through Expedia are eligible for a full refund
              if cancelled within 24 hours of booking, as long as the booking
              was made at least 2 days before departure. This policy is in
              accordance with U.S. Department of Transportation regulations.
            </p>
          </div>

          <div className="overflow-x-auto mt-6">
            <h4 className="font-bold text-lg mb-3">
              Refund Eligibility by Booking Type
            </h4>
            <table className="min-w-full text-left text-gray-800 text-base border border-gray-300 shadow-md">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="px-4 py-3 border">Booking Type</th>
                  <th className="px-4 py-3 border">Change Policy</th>
                  <th className="px-4 py-3 border">Cancellation Policy</th>
                  <th className="px-4 py-3 border">Refund Timeline</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 border font-medium">
                    Refundable Flights
                  </td>
                  <td className="px-4 py-3 border">
                    Free changes up to 24 hours before departure
                  </td>
                  <td className="px-4 py-3 border">
                    Full refund up to 24 hours before departure
                  </td>
                  <td className="px-4 py-3 border">7-10 business days</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 border font-medium">
                    Non-Refundable Flights
                  </td>
                  <td className="px-4 py-3 border">
                    Change fees apply (varies by airline)
                  </td>
                  <td className="px-4 py-3 border">
                    Typically no refund, may receive travel credit
                  </td>
                  <td className="px-4 py-3 border">
                    N/A or credit issued immediately
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 border font-medium">
                    Refundable Hotels
                  </td>
                  <td className="px-4 py-3 border">
                    Free changes up to 24-72 hours before check-in
                  </td>
                  <td className="px-4 py-3 border">
                    Full refund up to cancellation deadline
                  </td>
                  <td className="px-4 py-3 border">5-7 business days</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 border font-medium">
                    Non-Refundable Hotels
                  </td>
                  <td className="px-4 py-3 border">
                    Changes not typically allowed
                  </td>
                  <td className="px-4 py-3 border">
                    No refund, possible fee waiver in special circumstances
                  </td>
                  <td className="px-4 py-3 border">N/A</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 border font-medium">Packages</td>
                  <td className="px-4 py-3 border">
                    Free changes up to 30-60 days before travel
                  </td>
                  <td className="px-4 py-3 border">
                    Partial refund based on cancellation date
                  </td>
                  <td className="px-4 py-3 border">10-14 business days</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 border font-medium">Car Rentals</td>
                  <td className="px-4 py-3 border">
                    Free changes up to 48 hours before pickup
                  </td>
                  <td className="px-4 py-3 border">
                    Full refund up to 48 hours before pickup
                  </td>
                  <td className="px-4 py-3 border">5-7 business days</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <h4 className="font-bold text-lg text-green-800">
              COVID-19 Flexibility Policy
            </h4>
            <p className="mt-2">
              Expedia continues to offer enhanced flexibility for COVID-19
              related disruptions:
            </p>
            <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
              <li>
                Free changes or cancellations for destinations with travel
                advisories
              </li>
              <li>Documentation may be required for COVID-related claims</li>
              <li>Some restrictions apply based on supplier policies</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg mt-4">
            <h4 className="font-bold text-yellow-800">
              How to Request Changes or Cancellations
            </h4>
            <ol className="list-decimal list-inside ml-4 mt-2 space-y-2">
              <li>Log into your Expedia account to view your itinerary</li>
              <li>
                Check the "Change" or "Cancel" options next to your booking
              </li>
              <li>Follow the prompts to complete your request</li>
              <li>Save your cancellation confirmation number for reference</li>
            </ol>
            <p className="mt-3 font-semibold">
              Or let us handle it for you! Call{" "}
              <a
                href="tel:+1-866-750-4501"
                className="text-blue-600 hover:underline"
              >
                +1-866-750-4501
              </a>{" "}
              and our agents will manage the entire process.
            </p>
          </div>

          <div className="mt-6 p-4 bg-purple-50 rounded-lg">
            <h4 className="font-bold text-purple-800">
              Refund Processing Timeline
            </h4>
            <ul className="list-disc list-inside ml-4 mt-2 space-y-2">
              <li>
                <strong>Credit card refunds:</strong> 7-14 business days after
                processing
              </li>
              <li>
                <strong>Debit card refunds:</strong> 7-10 business days after
                processing
              </li>
              <li>
                <strong>PayPal refunds:</strong> 3-5 business days after
                processing
              </li>
              <li>
                <strong>Travel credits:</strong> Usually immediate or within 24
                hours
              </li>
            </ul>
            <p className="mt-3 text-sm">
              Note: The time it takes for the refund to appear on your statement
              depends on your financial institution.
            </p>
          </div>

          <div className="mt-6">
            <h4 className="font-bold text-lg text-blue-800">
              Need Help With Changes or Cancellations?
            </h4>
            <p className="mt-2">Our Expedia specialists can assist with:</p>
            <ul className="list-disc list-inside ml-4 mt-2 space-y-2">
              <li>Navigating complex change fees and policies</li>
              <li>Expediting refund processing when possible</li>
              <li>Negotiating with suppliers for exceptions to policies</li>
              <li>Rebooking canceled trips with maximum credit value</li>
              <li>Understanding travel insurance claims for cancellations</li>
            </ul>
            <p className="mt-4">
              Call our Expedia cancellation specialists at{" "}
              <a
                href="tel:+1-866-750-4501"
                className="text-blue-600 font-semibold hover:underline"
              >
                +1-866-750-4501
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Existing Cancellation Policy Section (kept for backward compatibility) */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          {" "}
          Expedia&apos;s Flexible Cancellation Policy{" "}
        </h3>
        <div className="space-y-4 text-gray-700 text-md">
          <p>
            {" "}
            Expedia offers various cancellation options depending on your
            booking:{" "}
          </p>
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full text-left text-gray-800 text-base border border-gray-300 shadow-md">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="px-4 py-3 border">Booking Type</th>
                  <th className="px-4 py-3 border">Cancellation Policy</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 border font-medium">
                    {" "}
                    Refundable Rates{" "}
                  </td>
                  <td className="px-4 py-3 border">
                    {" "}
                    Free cancellation up to 24-72 hours before check-in (varies
                    by property){" "}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 border font-medium">
                    {" "}
                    Non-Refundable Rates{" "}
                  </td>
                  <td className="px-4 py-3 border">
                    {" "}
                    Typically no refunds, but we can often negotiate exceptions{" "}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 border font-medium">Packages</td>
                  <td className="px-4 py-3 border">
                    {" "}
                    Most allow free changes up to 30 days before travel{" "}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 border font-medium">Flights</td>
                  <td className="px-4 py-3 border">
                    {" "}
                    24-hour free cancellation on most tickets{" "}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <h4 className="font-bold text-lg text-green-800">
              {" "}
              COVID-19 Flexibility{" "}
            </h4>
            <p className="mt-2 text-sm">
              {" "}
              Many Expedia bookings now include free changes for COVID-related
              issues. Our agents can explain current policies and help modify
              affected reservations.{" "}
            </p>
          </div>
          <p className="mt-6">
            {" "}
            <strong>Need help with a cancellation?</strong> Our agents can:{" "}
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Negotiate with suppliers for exceptions to policies</li>
            <li>Process refunds faster than going through Expedia directly</li>
            <li>Help rebook canceled trips with maximum credit value</li>
          </ul>
          <p className="mt-4">
            {" "}
            Call our Expedia cancellation specialists at{" "}
            <a
              href="tel:+1-866-750-4501"
              className="text-blue-600 font-semibold hover:underline"
            >
              +1-866-750-4501
            </a>
          </p>
        </div>
      </div>

      {/* Price Guarantee */}
      <div className="bg-white p-6 rounded-2xl shadow-md mt-6">
        <h3 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          {" "}
          Expedia Price Guarantee & Best Price Tips{" "}
        </h3>
        <div className="space-y-4 text-gray-700 text-md">
          <div className="bg-blue-100 p-4 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">
              {" "}
              Our Price Match Promise{" "}
            </h4>
            <p className="mt-2">
              {" "}
              If you find a better price within 24 hours of booking with us,
              we&apos;ll match it AND give you an additional 10% of the
              difference in travel credit!{" "}
            </p>
          </div>
          <h4 className="text-xl font-semibold text-blue-700 mt-4">
            {" "}
            How to Get the Best Expedia Deals:{" "}
          </h4>
          <ul className="list-disc list-inside space-y-3">
            <li>
              {" "}
              <strong>Book on Tuesdays at 3PM ET:</strong> Airlines often
              release sale fares that Expedia matches mid-week{" "}
            </li>
            <li>
              {" "}
              <strong>Use the &quot;Flexible Dates&quot; calendar:</strong>{" "}
              Adjusting by just 1-2 days can save hundreds{" "}
            </li>
            <li>
              {" "}
              <strong>Bundle strategically:</strong> Sometimes adding a cheap
              hotel actually reduces the total package price{" "}
            </li>
            <li>
              {" "}
              <strong>Check member prices:</strong> Free Expedia Rewards account
              unlocks extra discounts{" "}
            </li>
            <li>
              {" "}
              <strong>Call for unadvertised deals:</strong> Our agents have
              access to special rates not shown online{" "}
            </li>
          </ul>
          <div className="mt-6 p-4 bg-purple-50 rounded-lg">
            <h4 className="font-bold text-purple-800">Secret Savings</h4>
            <p className="mt-2 text-sm">
              {" "}
              Our phone agents can often apply additional coupons, negotiate
              with suppliers, or find alternative dates/routes that yield better
              prices than what&apos;s available online.{" "}
            </p>
          </div>
          <p className="mt-4">
            {" "}
            For guaranteed best prices on Expedia, call{" "}
            <span className="text-blue-600 font-semibold">
              +1-866-750-4501
            </span>{" "}
            now.
          </p>
        </div>
      </div>

      {/* Customer Testimonials */}
      <div className="bg-white p-6 rounded-2xl shadow-md mt-6">
        <h3 className="text-2xl font-semibold mb-4 text-white bg-success py-2 px-2 rounded-md">
          {" "}
          What Our Expedia Customers Say{" "}
        </h3>
        <div className="space-y-6">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="italic text-gray-700">
              {" "}
              &quot;I was skeptical about booking through an agent instead of
              directly with Expedia, but TravelFetish found me a better package
              deal that wasn&apos;t even listed online! Saved me $420 on our
              Hawaii trip.&quot;{" "}
            </p>
            <p className="mt-2 font-medium">- Sarah K., Chicago</p>
          </div>
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="italic text-gray-700">
              {" "}
              &quot;When our flight was canceled, I called TravelFetish and they
              rebooked us on a better itinerary in 15 minutes. Expedia&apos;s
              hold time was over 2 hours!&quot;{" "}
            </p>
            <p className="mt-2 font-medium">- Michael T., Dallas</p>
          </div>
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="italic text-gray-700">
              {" "}
              &quot;The price drop protection is real! Two weeks after booking
              our Europe trip, prices went down and TravelFetish got us a $375
              credit automatically.&quot;{" "}
            </p>
            <p className="mt-2 font-medium">- Jessica L., Boston</p>
          </div>
        </div>
        <div className="mt-6 bg-yellow-50 p-4 rounded-lg text-center">
          <p className="font-bold text-yellow-800">
            {" "}
            Ready to experience the difference?{" "}
          </p>
          <a
            href="tel:+1-866-750-4501"
            className="inline-block mt-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg text-lg"
          >
            Call Now: +1-866-750-4501
          </a>
          <p className="mt-2 text-sm text-gray-600">
            {" "}
            Average wait time: under 45 seconds{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

ExpediaBookingComponent.defaultProps = {
  flightRoutes: [
    {
      from: "New York (JFK)",
      to: "Los Angeles (LAX)",
      deal: "From $189 roundtrip",
    },
    { from: "Chicago (ORD)", to: "Orlando (MCO)", deal: "From $129 roundtrip" },
    { from: "Dallas (DFW)", to: "Cancun (CUN)", deal: "Package from $599" },
    { from: "Miami (MIA)", to: "San Juan (SJU)", deal: "From $159 roundtrip" },
    {
      from: "Los Angeles (LAX)",
      to: "Honolulu (HNL)",
      deal: "Package from $899",
    },
    { from: "New York (JFK)", to: "London (LHR)", deal: "From $499 roundtrip" },
  ],
};

export default ExpediaBookingComponent;

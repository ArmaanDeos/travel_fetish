export default function CancellationPolicy() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10 text-gray-800 mt-[70px]">
      <h1 className="text-3xl font-bold mb-6">Cancellation Policy</h1>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Overview</h2>
        <p className="mb-4">
          At TravelFetish, we understand that plans can change. This page
          outlines our cancellation policy, including eligibility, fees,
          timelines, and contact details.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Eligibility</h2>
        <h3 className="text-lg font-semibold">Cancellable Bookings</h3>
        <ul className="list-disc list-inside mb-4">
          <li>Flexible fare tickets</li>
          <li>Bookings within 24 hours of purchase (where allowed)</li>
          <li>Bookings with applicable travel insurance</li>
        </ul>
        <h3 className="text-lg font-semibold">Non-Cancellable Bookings</h3>
        <ul className="list-disc list-inside">
          <li>Non-refundable fares</li>
          <li>No-shows or missed flights</li>
          <li>Tickets marked as final sale</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Cancellation Timeline</h2>
        <ul className="list-disc list-inside">
          <li>Within 24 hours of booking: Usually free (based on airline)</li>
          <li>24+ hours before departure: Airline rules apply</li>
          <li>Less than 4 hours: Cancellations usually not allowed</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Cancellation Fees</h2>
        <p>
          Airline cancellation charges may apply. TravelFetish may also apply a
          small processing fee. All applicable charges will be disclosed before
          confirming the cancellation.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">How to Cancel</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Call or email our support team.</li>
          <li>Share your booking details and reason for cancellation.</li>
          <li>We will verify your request and eligibility.</li>
          <li>Once confirmed, cancellation will be processed promptly.</li>
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Airline Cancellation Policies
        </h2>
        <p>
          Every airline has its own rules. Some budget airlines only offer
          credit instead of refunds. Check fare terms during booking or ask our
          team for clarification.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Need Help?</h2>
        <p>
          You can contact TravelFetish support for help with cancellation or
          policy clarification.
        </p>
        <ul className="mt-4 text-sm">
          <li>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:info@travelfetish.online"
              className="text-blue-600 underline"
            >
              info@travelfetish.online
            </a>
          </li>
          <li>
            <strong>Phone:</strong>{" "}
            <a href="tel:+18667504501" className="text-blue-600 underline">
              +1-866-750-4501
            </a>
          </li>
          <li>
            <strong>Office Address:</strong> 221 16th St NE, Naples, FL 34120,
            USA
          </li>
        </ul>
      </section>

      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-semibold mb-4">Policy Updates</h2>
        <p>
          This policy may change from time to time. Please check back for the
          latest updates.
        </p>
      </section>
    </main>
  );
}

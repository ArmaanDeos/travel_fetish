import Head from "next/head";
import {
  FaMoneyBillWave,
  FaClock,
  FaRegCheckCircle,
  FaTimesCircle,
  FaInfoCircle,
  FaPhone,
} from "react-icons/fa";

export default function RefundPolicy() {
  return (
    <>
      {/* Hero Section */}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 mt-[70px]">
        <div className="bg-white   p-8 md:p-12">
          <div className="prose max-w-none text-gray-800">
            {/* Overview */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-primary-blue mb-6">
                Refund Policy
              </h2>
              <p className="mb-4">
                At Travelfetish, we understand that travel plans can change.
                This Refund Policy outlines how refunds are handled when you
                cancel flights or services.
              </p>
              <p>
                By using Travelfetish services, you agree to this policy in
                accordance with our Terms & Conditions.
              </p>
            </div>

            {/* Eligibility */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Refund Eligibility
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                  <FaRegCheckCircle className="text-green-500 text-xl mt-1" />
                  <div>
                    <h3 className="font-semibold text-primary-blue">
                      Eligible for Refund
                    </h3>
                    <ul className="list-disc pl-5 text-sm mt-2">
                      <li>
                        Fully-refundable tickets canceled within airline policy
                      </li>
                      <li>
                        Flights canceled by the airline or rescheduled
                        significantly
                      </li>
                      <li>Duplicate payments or unauthorized transactions</li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                  <FaTimesCircle className="text-red-500 text-xl mt-1" />
                  <div>
                    <h3 className="font-semibold text-primary-blue">
                      Not Eligible for Refund
                    </h3>
                    <ul className="list-disc pl-5 text-sm mt-2">
                      <li>Non-refundable fares or promotional tickets</li>
                      <li>Missed flights due to personal error or delay</li>
                      <li>
                        No-shows or failure to meet documentation requirements
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Processing Time */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Refund Processing Time
              </h2>
              <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                <FaClock className="text-primary-blue text-2xl mt-1" />
                <div>
                  <p className="mb-2">
                    After refund approval, processing times depend on your
                    payment method:
                  </p>
                  <ul className="list-disc pl-5 text-sm">
                    <li>Credit/Debit Card: 7–14 business days</li>
                    <li>Bank Transfers: 5–10 business days</li>
                    <li>Wallets (UPI, PayPal, etc.): 3–7 business days</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Fees */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Cancellation & Service Fees
              </h2>
              <p className="mb-4">
                Refunds are subject to any airline cancellation fees.
                Travelfetish may charge a processing service fee which is
                non-refundable.
              </p>
            </div>

            {/* Procedure */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Refund Procedure
              </h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Email or call us with your refund request.</li>
                <li>Provide booking reference, passenger name, and reason.</li>
                <li>
                  Our team confirms with the airline and validates your
                  eligibility.
                </li>
                <li>Refund is issued to your original payment method.</li>
              </ol>
            </div>

            {/* Airline-Specific Info */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Airline-Specific Rules
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                <div className="flex">
                  <FaInfoCircle className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <p className="ml-3 text-sm text-blue-800">
                    Refunds depend on the fare rules set by the airline.
                    Low-cost carriers may only offer travel credits.
                  </p>
                </div>
              </div>
              <p>
                Always review your fare terms when booking. For help, contact
                our support team.
              </p>
            </div>

            {/* Contact */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Contact for Refund Assistance
              </h2>
              <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                <FaPhone className="text-primary-blue text-xl mt-1" />
                <div>
                  <p className="mb-2">Need help? Contact us for assistance:</p>
                  <ul className="list-disc pl-5 text-sm">
                    <li>
                      Email:{" "}
                      <a
                        href="mailto:info@travelfetish.online"
                        className="text-primary-blue hover:underline"
                      >
                        info@travelfetish.online
                      </a>
                    </li>
                    <li>Phone: +1-866-750-4501</li>
                    <li>Office: 221 16th St NE, Naples, FL 34120, USA</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Updates */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Policy Updates
              </h2>
              <p>
                Travelfetish may revise this policy at any time. Please review
                this page periodically for changes. Your continued use of our
                services means you accept any updates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import Head from "next/head";
import { FaExclamationTriangle, FaInfoCircle, FaPhone } from "react-icons/fa";

export default function Disclaimer() {
  return (
    <>
      {/* Hero Section */}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 mt-[70px]">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <div className="prose max-w-none text-gray-800">
            {/* General Notice */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-primary-blue mb-6">
                General Information
              </h2>
              <p>
                The content available on this website – travelfetish.online – is
                for informational purposes only. While we aim to maintain
                accuracy, all information including pricing, availability, and
                policies may change without prior notice.
              </p>
              <p>
                Theairetickets makes no guarantees or warranties, express or
                implied, about the completeness, accuracy, or suitability of the
                website content or services.
              </p>
            </div>

            {/* Third Party Links */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Third-Party Links & Affiliates
              </h2>
              <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                <FaInfoCircle className="text-primary-blue text-xl mt-1" />
                <div>
                  <p className="mb-2">
                    Theairetickets may feature third-party travel platforms,
                    booking engines, or affiliate links. We do not control the
                    content or policies of those external sites.
                  </p>
                  <p>
                    We are not responsible for any loss or inconvenience caused
                    due to use of third-party services listed on our website.
                  </p>
                </div>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Limitation of Liability
              </h2>
              <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                <FaExclamationTriangle className="text-red-500 text-xl mt-1" />
                <div>
                  <p className="mb-2">
                    Under no circumstance shall Theairetickets, its partners, or
                    affiliates be held responsible for direct, indirect, or
                    incidental damages resulting from the use of this website or
                    reliance on its content.
                  </p>
                  <p className="text-sm text-neutral-600">
                    This includes financial loss, missed bookings, data loss, or
                    disruptions, even if advised in advance.
                  </p>
                </div>
              </div>
            </div>

            {/* No Guarantee Clause */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                No Guarantee
              </h2>
              <p>
                Theairetickets does not promise uninterrupted access to our site
                or guarantee the availability of flight prices or schedules.
                Bookings are subject to airline confirmation.
              </p>
              <p>
                Pricing or availability shown on our site may be affected by
                real-time changes and technical variations.
              </p>
            </div>

            {/* Contact Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Contact Us
              </h2>
              <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                <FaPhone className="text-primary-blue text-xl mt-1" />
                <div>
                  <p className="mb-2">
                    For any concerns or inquiries regarding this disclaimer,
                    please reach out to our support team:
                  </p>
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
                    <li>Address: 221 16th St NE, Naples, FL 34120, USA</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Final Note */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-primary-blue mb-6">
                Disclaimer Updates
              </h2>
              <p>
                Theairetickets reserves the right to amend this disclaimer at
                any time without notice. Please revisit this page periodically
                to stay updated.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

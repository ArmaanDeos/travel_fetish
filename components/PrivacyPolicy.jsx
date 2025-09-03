import Head from "next/head";

export default function PrivacyPolicy() {
  return (
    <>
      <div className="max-w-4xl mx-auto px-6 py-16 text-gray-800 mt-[70px]">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

        <p className="mb-4">
          At TravelFetish.online, accessible from TravelFetish.online, one of
          our top priorities is the privacy of our visitors. This Privacy Policy
          document outlines the types of information collected and recorded by
          TravelFetish and how we use it.
        </p>

        <p className="mb-4">
          If you have additional questions or need more information about our
          Privacy Policy, feel free to contact us at:
          <br />
          Email:{" "}
          <a href="mailto:info@travelfetish.online" className="text-blue-600">
            info@travelfetish.online
          </a>{" "}
          <br />
          Phone:{" "}
          <a href="tel:+1-866-750-4501" className="text-blue-600">
            +1-866-750-4501
          </a>{" "}
          <br />
          Address: 221 16th St NE, Naples, FL 34120, USA
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Consent</h2>
        <p>
          By using our website, you hereby consent to our Privacy Policy and
          agree to its terms.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Information We Collect
        </h2>
        <p>
          The personal information you are asked to provide, and the reasons for
          which you are asked, will be made clear when we ask you to provide it.
        </p>
        <p>
          If you contact us directly, we may receive additional information such
          as your name, email, phone number, message content, and attachments.
        </p>
        <p>
          If you register for an account, we may ask for your name, company
          name, address, email, and phone number.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          How We Use Your Information
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Provide, operate, and maintain our website</li>
          <li>Improve, personalize, and expand our website</li>
          <li>Understand and analyze how you use our site</li>
          <li>Develop new services and features</li>
          <li>Communicate with you for customer service and marketing</li>
          <li>Send you emails</li>
          <li>Prevent fraud</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Log Files</h2>
        <p>
          TravelFetish.online follows a standard procedure of using log files.
          These files log visitors when they visit websites. The information
          includes IP address, browser type, ISP, date/time stamp,
          referring/exit pages, and number of clicks.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Advertising Partners
        </h2>
        <p>
          Third-party ad servers may use cookies, JavaScript, or Web Beacons in
          their advertisements and links that appear on TravelFetish.online.
          They automatically receive your IP address when this occurs to measure
          ad effectiveness and personalize content.
        </p>
        <p>
          TravelFetish has no access to or control over these cookies used by
          third-party advertisers.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Third Party Privacy Policies
        </h2>
        <p>
          TravelFetish's Privacy Policy does not apply to other advertisers or
          websites. Please consult their privacy policies for more details.
        </p>
        <p>
          You can disable cookies through your browser settings. Learn more at
          your browser’s official site.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          CCPA Privacy Rights
        </h2>
        <p>
          Under the California Consumer Privacy Act (CCPA), California consumers
          have the right to:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Request disclosure of personal data collected</li>
          <li>Request deletion of personal data</li>
          <li>Request that personal data is not sold</li>
        </ul>
        <p>
          If you make a request, we have one month to respond. Contact us to
          exercise these rights.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          GDPR Data Protection Rights
        </h2>
        <p>All users are entitled to the following:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Access to your personal data</li>
          <li>Rectification of inaccurate data</li>
          <li>Erasure of your data under certain conditions</li>
          <li>Restriction of processing under certain conditions</li>
          <li>Object to processing under certain conditions</li>
          <li>Data portability</li>
        </ul>
        <p>
          If you make a request, we have one month to respond. Contact us to
          exercise these rights.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Children’s Information
        </h2>
        <p>
          Protecting children online is important to us. We do not knowingly
          collect personal data from children under 13. If you believe your
          child provided this kind of data, contact us and we will promptly
          remove it.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">
          Our Advertising Partners
        </h2>
        <p>
          Some advertisers may use cookies and web beacons. Each has its own
          privacy policy for user data. Please review those policies for more
          details.
        </p>
      </div>
    </>
  );
}

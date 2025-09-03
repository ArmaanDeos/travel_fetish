import Head from "next/head";

export default function TermsConditions() {
  return (
    <>
      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-10 text-gray-800 mt-[70px]">
        <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>
        <section className="mb-12 space-y-4">
          <h2 className="text-2xl font-bold">
            Welcome to Travelfetish.online!
          </h2>
          <p>
            These Terms and Conditions outline the rules and regulations for
            using the Travelfetish.online website. By accessing this website, we
            assume you accept these terms and conditions. Do not continue to use
            Travelfetish.online if you do not agree to all of the terms stated
            on this page.
          </p>
          <p>
            The following terminology applies to these Terms & Conditions,
            Privacy Policy, and Disclaimer Notice: "Client", "You", and "Your"
            refer to you, the person accessing this website and accepting the
            Company’s terms. "The Company", "Ourselves", "We", "Our", and "Us"
            refer to our business. "Party", "Parties", or "Us" refers to both
            the Client and ourselves.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">Cookies</h2>
          <p>
            We use cookies. By accessing Travelfetish.online, you agreed to use
            cookies in accordance with our Privacy Policy. Cookies are used to
            enable certain functionalities and to enhance your user experience.
            Our advertising partners may also use cookies.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">License</h2>
          <p>
            Unless stated otherwise, Travelfetish.online and/or its licensors
            own the intellectual property rights for all content on the site.
            You may access content from Travelfetish.online for personal use
            subject to restrictions set in these terms.
          </p>
          <p>You must not:</p>
          <ul className="list-disc pl-6">
            <li>Republish material from Travelfetish.online</li>
            <li>Sell, rent, or sub-license material</li>
            <li>Reproduce or copy material</li>
            <li>Redistribute content</li>
          </ul>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">User Comments</h2>
          <p>
            Some areas of the website allow users to post comments.
            Travelfetish.online does not filter or edit comments before they
            appear. Comments reflect the views of the person posting them, not
            the company. We reserve the right to remove inappropriate or
            offensive comments.
          </p>
          <p>You warrant and represent that:</p>
          <ul className="list-disc pl-6">
            <li>You have the right to post the comments</li>
            <li>Your comments do not violate intellectual property rights</li>
            <li>Your comments are not defamatory, offensive, or unlawful</li>
            <li>
              Your comments will not be used to solicit business or promote
              illegal activities
            </li>
          </ul>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">Hyperlinking to Our Content</h2>
          <p>
            Certain organizations (e.g., government agencies, search engines,
            news outlets) may link to our website without prior written
            approval. Others may request approval to link to us.
          </p>
          <p>
            Approved organizations may hyperlink to our website as long as the
            link is:
          </p>
          <ul className="list-disc pl-6">
            <li>Not deceptive or misleading</li>
            <li>Does not falsely imply sponsorship or endorsement</li>
            <li>Fits within the context of the linking party’s site</li>
          </ul>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">iFrames</h2>
          <p>
            Without prior approval and written permission, you may not create
            frames around our webpages that alter the visual presentation or
            appearance of our site.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">Content Liability</h2>
          <p>
            We shall not be held responsible for any content that appears on
            your website. You agree to protect us from all claims arising from
            your website.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">Reservation of Rights</h2>
          <p>
            We reserve the right to request the removal of any link or all links
            to our website. By linking to our site, you agree to be bound by
            these linking terms and conditions.
          </p>
        </section>

        <section className="mb-12 space-y-4">
          <h2 className="text-xl font-semibold">Disclaimer</h2>
          <p>
            To the maximum extent permitted by law, we exclude all
            representations, warranties, and conditions relating to our website
            and the use of this website. Nothing in this disclaimer will:
          </p>
          <ul className="list-disc pl-6">
            <li>
              Limit or exclude our or your liability for death or personal
              injury
            </li>
            <li>
              Limit or exclude our or your liability for fraud or fraudulent
              misrepresentation
            </li>
            <li>
              Limit any of our or your liabilities in a way not permitted under
              applicable law
            </li>
            <li>
              Exclude any of our or your liabilities that may not be excluded
              under applicable law
            </li>
          </ul>
          <p>
            As long as the website and its information/services are provided
            free of charge, we will not be liable for any loss or damage of any
            nature.
          </p>
        </section>

        <section className="pt-8 border-t border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
          <p>
            If you have any questions about these Terms & Conditions, please
            contact us:
          </p>
          <ul className="text-gray-700 mt-2 space-y-1">
            <li>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:info@travelfetish.online"
                className="text-blue-600 hover:underline"
              >
                info@travelfetish.online
              </a>
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a
                href="tel:+1-866-750-4501"
                className="text-blue-600 hover:underline"
              >
                +1-866-750-4501
              </a>
            </li>
            <li>
              <strong>Address:</strong> 221 16th St NE, Naples, FL 34120, USA
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}

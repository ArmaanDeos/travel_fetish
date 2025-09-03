import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RefundPolicy from "@/components/RefundPolicy";

export const metadata = {
  title:
    "Flight Refund Policy | TheaireticketsDeal - Call for Cancellations & Refunds",
  description:
    "Understand TheaireticketsDeal’s refund policy for airline bookings. For cancellations, changes, or refunds—call our 24/7 support team for instant assistance.",
  keywords:
    "flight refund policy, airline ticket refund, cancellation policy, get refund flight ticket, 24/7 refund assistance, call airline support, airline phone number, cancel flight booking, refund on cancellation, flight booking help, talk to travel agent, customer service refund",
};

const RefundPolicyPage = () => {
  return (
    <div className="">
      <Header />
      <RefundPolicy />
      <Footer />
    </div>
  );
};

export default RefundPolicyPage;

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TermsAndConditions from "@/components/TermsConditions";

export const metadata = {
  title: "Terms & Conditions | Theairetickets - Airline Booking Policies",
  description:
    "Read the terms and conditions for booking flights with Theairetickets. For support, flight changes, or cancellations, call our 24/7 booking assistance helpline.",
  keywords:
    "airline booking terms, flight reservation terms, travel booking policy, airline terms and conditions, booking flight phone number, call airline to book, 24/7 booking assistance, Theairetickets terms, phone-only flight booking, flight ticket cancellation terms",
};

const TermsConditionPage = () => {
  return (
    <div className="">
      <Header />
      <TermsAndConditions />
      <Footer />
    </div>
  );
};

export default TermsConditionPage;

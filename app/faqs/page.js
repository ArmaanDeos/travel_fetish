import FAQs from "@/components/Faqs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "Flight Booking FAQs | Call Theairetickets for 24/7 Travel Assistance",
  description:
    "Find answers to common flight booking questions. Need immediate help? Call Theairetickets 24/7 support line for reservations, cancellations, and changes.",
  keywords:
    "flight booking support, airline phone number, airline customer service, flight cancellation help, 24/7 travel support, talk to a travel agent, flight reservation helpline, call to book flights, flight assistance phone number",
};

const FaqsPage = () => {
  return (
    <div className="">
      <Header />
      <FAQs />
      <Footer />
    </div>
  );
};

export default FaqsPage;

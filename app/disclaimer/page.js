import Disclaimer from "@/components/Disclaimer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title:
    "Disclaimer | TheaireticketsDeal - Airline Booking & Travel Information",
  description:
    "Read the TheaireticketsDeal disclaimer for airline reservations, third-party services, and travel booking details. For booking assistance, call our 24/7 support line.",
  keywords:
    "Discalimer TheaireticketsDeal, flight booking support, airline phone number, airline customer service, flight cancellation help, 24/7 travel support, talk to a travel agent, flight reservation helpline, call to book flights, flight assistance phone number",
};

const DisclaimerPage = () => {
  return (
    <div>
      <Header />
      <Disclaimer />
      <Footer />
    </div>
  );
};

export default DisclaimerPage;

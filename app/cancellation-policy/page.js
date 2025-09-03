import CancellationPolicy from "@/components/CancellationPolicy";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "Flight Cancellation Policy | Call to Cancel or Change Your Booking",
  description:
    "Learn about TheaireticketsDeal’s flight cancellation policy. Need help? Call now to speak with an agent for cancellations, changes, or refunds – 24/7 assistance!",
  keywords:
    "Airline Reservation, Flight Reservation, cheap flight tickets, airline phone number, flight booking, flight ticket booking online, Call to Book Flights, Speak to a Travel Agent Now, Instant Flight Reservation by Phone, exclusive phone-only flight deals, 24/7 booking helpline, Book flights over phone, Best Price Guarantee Flights, airline customer care number",
};

export default function CancellationPolicyPage() {
  return (
    <div>
      <Header />
      <CancellationPolicy />
      <Footer />
    </div>
  );
}

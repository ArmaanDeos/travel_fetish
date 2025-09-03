import Footer from "@/components/Footer";
import GenericBanner from "@/components/GenericElements/Banner";
import GenericContent from "@/components/GenericElements/GenericContent";
import GenericFlightDeals from "@/components/GenericElements/GenericFlightDeals";
import MobilePromo from "@/components/GenericElements/MobilePromo";
import MobilePromoModal from "@/components/GenericElements/MobilePromoModal";
import Header from "@/components/Header";
import WhyChooseUs from "@/components/WhyChooseUs";

export const metadata = {
  title: "Flight Reservation | Call to Book Airline Tickets Online 24/7",
  description:
    "Reserve your flight quickly and easily. Call our 24/7 flight reservation desk to book domestic and international airline tickets with expert assistance and exclusive phone-only deals.",
  keywords: [
    "Flight reservation",
    "Airline reservation",
    "Book flight tickets",
    "Flight booking phone number",
    "Call to book flights",
    "24/7 flight booking",
    "Domestic flight reservation",
    "International flight booking",
    "air ticket booking",
    "flight ticket booking",
    "cheap airline tickets",
    "airline phone number for booking",
    "book airline tickets online",
    "change flight booking",
    "cancel flight ticket",
    "airline customer service",
    "flight booking support",
    "call center flight reservation",
    "airfare deals",
    "last minute flight booking",
    "online flight reservation",
    "airline booking help",
    "ticket reschedule assistance",
    "flight refund request",
  ],
};

const FlightReservationPage = () => {
  return (
    <div className="">
      <Header />
      <MobilePromo />
      <GenericBanner
        title="Book Your Flight with Confidence"
        subtitle="Call our 24/7 airline desk to reserve your tickets instantly."
        backgroundImage="/images/flights-bg.jpg"
      />
      <WhyChooseUs />
      <GenericFlightDeals />
      <GenericContent />
      <Footer />
      <MobilePromoModal />
    </div>
  );
};

export default FlightReservationPage;

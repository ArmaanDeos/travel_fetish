import AboutUs from "@/components/AboutUs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "About Theairetickets Deal | Trusted Airline Reservation Partner",
  description:
    "Theairetickets Deal is your trusted partner for flight reservations. Learn about our commitment to premium customer service, exclusive phone-only deals, and 24/7 booking support.",
  keywords:
    "About Theairetickets Deal, Airline Reservation, Flight Reservation, trusted flight booking agency, phone flight booking, customer support travel agency, 24/7 airline support, call to book flights, exclusive flight deals, USA travel agency",
};

const AboutUsPage = () => {
  return (
    <div>
      <Header />
      <AboutUs />
      <Footer />
    </div>
  );
};

export default AboutUsPage;

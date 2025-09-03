import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title:
    "Contact Us : Theairetickets | 24/7 Airline Reservation Help & Support",
  description:
    "Get in touch with Theairetickets for flight bookings, changes, cancellations, or refunds. Call our 24/7 helpline or fill out the form for quick assistance.",
  keywords:
    "Contact Theairetickets, flight booking support, airline phone number, airline customer service, flight cancellation help, 24/7 travel support, talk to a travel agent, flight reservation helpline, call to book flights, flight assistance phone number",
};

const ContactUsPage = () => {
  return (
    <div>
      <Header />
      <ContactUs />
      <Footer />
    </div>
  );
};

export default ContactUsPage;

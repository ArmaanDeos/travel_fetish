import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PrivacyPolicy from "@/components/PrivacyPolicy";

export const metadata = {
  title: "Privacy Policy | Theairetickets - Safe & Secure Travel Booking",
  description:
    "Read Theairetickets’s privacy policy to learn how we protect your data while booking airline tickets, flights, and travel services. 100% secure and confidential.",
  keywords:
    "privacy policy, airline booking privacy, data protection, secure flight booking, personal information safety, Theairetickets privacy, airline reservation policy, travel data protection, secure travel booking, booking security",
};

const PrivacyPolicyPage = () => {
  return (
    <div className="">
      <Header />
      <PrivacyPolicy />
      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;

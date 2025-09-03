import CallChatBox from "@/components/CallChatBox";
import DomesticInternationalFlightDeals from "@/components/DomesticInternationalDeals";
import FlightBookingInfo from "@/components/FlightBookingInfo";
import FlightDeals from "@/components/FlightDeals";
import FlightRouteDeals from "@/components/FlightRouteDeals";
import FlightRoutesDeal from "@/components/FlightRouteDeals";
import Footer from "@/components/Footer";
import GenericContent from "@/components/GenericContent";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import MoveToTopButton from "@/components/MoveToTopButton";
import PopularDestinations from "@/components/PopularDestination";
import WhyChooseUs from "@/components/WhyChooseUs";

const HomePage = () => {
  return (
    <div className="">
      <Header />
      <HeroBanner
        heading="Your Next Adventure Starts with Travelfetish"
        subheading="Exclusive flight deals, hand-picked just for you. Book with confidence & save big."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/30"
        ctaText="Call Now for Special Offers"
        ctaPhone="+1-866-750-4501"
      />

      <WhyChooseUs />
      <PopularDestinations />
      <FlightDeals />
      <GenericContent />
      <FlightBookingInfo />
      <Footer />
      <MoveToTopButton />
      <CallChatBox />
    </div>
  );
};

export default HomePage;

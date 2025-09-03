import FrenchBeeAirlinesContent from "@/components/Content/FrenchBeeContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "FrenchBee Airlines";

export const metadata = {
  title:
    "FrenchBee Airlines Flights | Book Online & Get Exclusive Deals - TravelFetish",
  description:
    "Book FrenchBee Airlines flights online with TravelFetish and enjoy affordable fares, seamless bookings, and exclusive deals. Compare prices, reserve tickets, and call our FrenchBee booking desk today!",
  keywords:
    "FrenchBee Airlines Flights, FrenchBee Booking, FrenchBee Tickets, Book FrenchBee Flights, FrenchBee Reservations, FrenchBee Flight Deals, TravelFetish",
};

const frenchBeeRoutes = [
  {
    date: "07 Oct 2025 - 14 Oct 2025",
    fromCode: "SFO",
    fromCity: "San Francisco",
    toCode: "ORY",
    toCity: "Paris Orly",
    price: "$480.00",
    duration: "10h 55m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "BF 711",
  },
  {
    date: "12 Oct 2025 - 19 Oct 2025",
    fromCode: "LAX",
    fromCity: "Los Angeles",
    toCode: "ORY",
    toCity: "Paris Orly",
    price: "$520.00",
    duration: "11h 20m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "BF 721",
  },
  {
    date: "18 Oct 2025 - 25 Oct 2025",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "ORY",
    toCity: "Paris Orly",
    price: "$450.00",
    duration: "7h 40m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "BF 751",
  },
  {
    date: "24 Oct 2025 - 31 Oct 2025",
    fromCode: "SFO",
    fromCity: "San Francisco",
    toCode: "PPT",
    toCity: "Tahiti",
    price: "$720.00",
    duration: "8h 15m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "BF 701",
  },
  {
    date: "30 Oct 2025 - 06 Nov 2025",
    fromCode: "MIA",
    fromCity: "Miami",
    toCode: "ORY",
    toCity: "Paris Orly",
    price: "$510.00",
    duration: "9h 35m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "BF 741",
  },
  {
    date: "05 Nov 2025 - 12 Nov 2025",
    fromCode: "ORD",
    fromCity: "Chicago",
    toCode: "ORY",
    toCity: "Paris Orly",
    price: "$495.00",
    duration: "8h 55m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "BF 731",
  },
];

const FrenchBeePage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="FrenchBee Airlines Booking Desk - TravelFetish"
        primaryBgClass="bg-[#00AEEF]"
        textColorClass="text-white"
        buttonColorClass="bg-[#00AEEF]"
      />

      <HeroBanner
        heading="Book FrenchBee Airlines Flights & Exclusive Online Deals - TravelFetish"
        subheading="Fly affordably between the USA, Paris, and Tahiti with FrenchBee Airlines. Compare fares, grab special deals, and call our 24/7 TravelFetish booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/frenchbee-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="FrenchBee Airlines"
        airlineLogo="/images/logo/fb-logo.png"
        routes={frenchBeeRoutes}
      />

      <FrenchBeeAirlinesContent phoneNumber="+1-866-750-4501" />
      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#00AEEF]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default FrenchBeePage;

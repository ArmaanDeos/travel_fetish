import BritishAirwaysContent from "@/components/Content/BritishContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "British Airways";

export const metadata = {
  title:
    "British Airways Flights |  Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book British Airways flights online and enjoy premium services, flexible fares, and exclusive offers. Compare prices, reserve tickets, and speak with our experts for the best deals today!",
  keywords:
    "British Airways Flights, British Airways Booking, British Airways Tickets, Book British Airways Flights, British Airways Reservations, British Airways Flight Deals",
};

const britishRoutes = [
  {
    date: "05 Oct 2025 - 12 Oct 2025",
    fromCode: "LHR",
    fromCity: "London Heathrow",
    toCode: "JFK",
    toCity: "New York",
    price: "$550.00",
    duration: "7h 15m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "BA 179",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "LHR",
    fromCity: "London Heathrow",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$640.00",
    duration: "11h 10m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "BA 283",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "LHR",
    fromCity: "London Heathrow",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$580.00",
    duration: "8h 25m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "BA 295",
  },
  {
    date: "28 Oct 2025 - 04 Nov 2025",
    fromCode: "LHR",
    fromCity: "London Heathrow",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$320.00",
    duration: "1h 15m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "BA 314",
  },
  {
    date: "02 Nov 2025 - 09 Nov 2025",
    fromCode: "LHR",
    fromCity: "London Heathrow",
    toCode: "FRA",
    toCity: "Frankfurt",
    price: "$350.00",
    duration: "1h 30m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "BA 902",
  },
  {
    date: "10 Nov 2025 - 17 Nov 2025",
    fromCode: "LHR",
    fromCity: "London Heathrow",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$300.00",
    duration: "1h 20m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "BA 438",
  },
];

const BritishAirwaysPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="British Airways Booking Desk"
        primaryBgClass="bg-[#075AAA]"
        textColorClass="text-white"
        buttonColorClass="bg-[#075AAA]"
      />

      <HeroBanner
        heading="Book British Airways Flights & Exclusive Online Deals"
        subheading="Fly with comfort, style, and premium services. Compare fares, grab discounts, and call our 24/7 British Airways Booking Desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/british-airline.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="British Airways"
        airlineLogo="/images/logo/ba-logo.png"
        routes={britishRoutes}
      />
      <BritishAirwaysContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#075AAA]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default BritishAirwaysPage;

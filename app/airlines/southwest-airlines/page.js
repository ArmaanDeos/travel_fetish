import SouthwestAirlinesContent from "@/components/Content/SouthwestAirlinesContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Southwest Airlines";

export const metadata = {
  title:
    "Southwest Airlines Flights | Book Online & Exclusive Deals - TravelFetish",
  description:
    "Book Southwest Airlines flights online with TravelFetish and enjoy exclusive discounts, smooth bookings, and premium services. Reserve your Southwest tickets today or call our booking desk for assistance!",
  keywords:
    "Southwest Airlines Flights, Southwest Booking, Southwest Tickets, Book Southwest Flights, Southwest Reservations, Southwest Flight Deals, TravelFetish",
};

const southwestRoutes = [
  {
    date: "05 Oct 2025 - 12 Oct 2025",
    fromCode: "LAX",
    fromCity: "Los Angeles",
    toCode: "LAS",
    toCity: "Las Vegas",
    price: "$99.00",
    duration: "1h 10m",
    stops: 0,
    baggage: "2 free checked bags",
    flightNumber: "WN 1523",
  },
  {
    date: "10 Oct 2025 - 17 Oct 2025",
    fromCode: "DAL",
    fromCity: "Dallas Love Field",
    toCode: "DEN",
    toCity: "Denver",
    price: "$129.00",
    duration: "2h 5m",
    stops: 0,
    baggage: "2 free checked bags",
    flightNumber: "WN 874",
  },
  {
    date: "15 Oct 2025 - 22 Oct 2025",
    fromCode: "ORD",
    fromCity: "Chicago Midway",
    toCode: "ATL",
    toCity: "Atlanta",
    price: "$145.00",
    duration: "1h 55m",
    stops: 0,
    baggage: "2 free checked bags",
    flightNumber: "WN 402",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "HOU",
    fromCity: "Houston Hobby",
    toCode: "PHX",
    toCity: "Phoenix",
    price: "$159.00",
    duration: "2h 20m",
    stops: 0,
    baggage: "2 free checked bags",
    flightNumber: "WN 631",
  },
  {
    date: "25 Oct 2025 - 01 Nov 2025",
    fromCode: "MCO",
    fromCity: "Orlando",
    toCode: "BWI",
    toCity: "Baltimore",
    price: "$135.00",
    duration: "2h 40m",
    stops: 0,
    baggage: "2 free checked bags",
    flightNumber: "WN 912",
  },
  {
    date: "03 Nov 2025 - 10 Nov 2025",
    fromCode: "SAN",
    fromCity: "San Diego",
    toCode: "SFO",
    toCity: "San Francisco",
    price: "$105.00",
    duration: "1h 30m",
    stops: 0,
    baggage: "2 free checked bags",
    flightNumber: "WN 230",
  },
];

const SouthwestAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Bar */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Southwest Airlines Booking Desk - TravelFetish"
        primaryBgClass="bg-[#304CB2]"
        textColorClass="text-white"
        buttonColorClass="bg-[#304CB2]"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Book Southwest Airlines Flights & Exclusive Online Deals - TravelFetish"
        subheading="Fly across the USA with Southwest Airlines and enjoy affordable fares, free checked bags, and exclusive offers. Compare prices, book online, or call TravelFetish for quick reservations."
        showForm={true}
        imagePath="/images/airlines/southwest-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      {/* Top Routes */}
      <TopFlightRoutes
        airlineName="Southwest Airlines"
        airlineLogo="/images/logo/so-logo.png"
        routes={southwestRoutes}
      />

      <SouthwestAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      {/* Mobile Booking Modal */}
      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#304CB2]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default SouthwestAirlinesPage;

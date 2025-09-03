import TurkishAirlinesContent from "@/components/Content/TurkishContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Turkish Airlines";

export const metadata = {
  title:
    "Turkish Airlines Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book Turkish Airlines flights online and enjoy seamless bookings, premium services, and unbeatable deals. Compare fares, reserve tickets, and call our Turkish Airlines booking desk today!",
  keywords:
    "Turkish Airlines Flights, Turkish Airlines Booking, Turkish Airlines Tickets, Book Turkish Flights, Turkish Airlines Reservations, Turkish Airlines Flight Deals",
};

const turkishRoutes = [
  {
    date: "08 Oct 2025 - 15 Oct 2025",
    fromCode: "IST",
    fromCity: "Istanbul",
    toCode: "JFK",
    toCity: "New York",
    price: "$590.00",
    duration: "10h 45m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "TK 1",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "IST",
    fromCity: "Istanbul",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$670.00",
    duration: "13h 15m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "TK 9",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "IST",
    fromCity: "Istanbul",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$640.00",
    duration: "11h 05m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "TK 5",
  },
  {
    date: "26 Oct 2025 - 02 Nov 2025",
    fromCode: "IST",
    fromCity: "Istanbul",
    toCode: "BOS",
    toCity: "Boston",
    price: "$570.00",
    duration: "10h 30m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "TK 81",
  },
  {
    date: "02 Nov 2025 - 09 Nov 2025",
    fromCode: "IST",
    fromCity: "Istanbul",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$240.00",
    duration: "3h 25m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "TK 1821",
  },
  {
    date: "08 Nov 2025 - 15 Nov 2025",
    fromCode: "IST",
    fromCity: "Istanbul",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$260.00",
    duration: "3h 30m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "TK 1953",
  },
];

const TurkishAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Turkish Airlines Booking Desk"
        primaryBgClass="bg-[#0D1F4B]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0D1F4B]"
      />

      <HeroBanner
        heading="Book Turkish Airlines Flights & Exclusive Online Deals"
        subheading="Fly in comfort and style with Turkish Airlines. Compare fares, grab discounts, and call our 24/7 booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/turkish-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Turkish Airlines"
        airlineLogo="/images/logo/ta-logo.png"
        routes={turkishRoutes}
      />

      <TurkishAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#0D1F4B]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default TurkishAirlinesPage;

import LufthansaAirlinesContent from "@/components/Content/LufthansaAirlines";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Lufthansa Airlines";

export const metadata = {
  title:
    "Lufthansa Airlines Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book Lufthansa Airlines flights online and enjoy premium services, seamless bookings, and exclusive deals. Compare fares, reserve tickets, and call our Lufthansa booking desk today!",
  keywords:
    "Lufthansa Flights, Lufthansa Airlines Booking, Lufthansa Tickets, Book Lufthansa Flights, Lufthansa Reservations, Lufthansa Flight Deals",
};

const lufthansaRoutes = [
  {
    date: "06 Oct 2025 - 13 Oct 2025",
    fromCode: "FRA",
    fromCity: "Frankfurt",
    toCode: "JFK",
    toCity: "New York",
    price: "$580.00",
    duration: "8h 15m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "LH 400",
  },
  {
    date: "12 Oct 2025 - 19 Oct 2025",
    fromCode: "MUC",
    fromCity: "Munich",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$640.00",
    duration: "11h 20m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "LH 452",
  },
  {
    date: "18 Oct 2025 - 25 Oct 2025",
    fromCode: "FRA",
    fromCity: "Frankfurt",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$620.00",
    duration: "9h 05m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "LH 430",
  },
  {
    date: "24 Oct 2025 - 31 Oct 2025",
    fromCode: "MUC",
    fromCity: "Munich",
    toCode: "BOS",
    toCity: "Boston",
    price: "$560.00",
    duration: "8h 50m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "LH 424",
  },
  {
    date: "30 Oct 2025 - 06 Nov 2025",
    fromCode: "FRA",
    fromCity: "Frankfurt",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$220.00",
    duration: "1h 15m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "LH 1044",
  },
  {
    date: "05 Nov 2025 - 12 Nov 2025",
    fromCode: "MUC",
    fromCity: "Munich",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$250.00",
    duration: "1h 25m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "LH 2306",
  },
];

const LufthansaAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Lufthansa Airlines Booking Desk"
        primaryBgClass="bg-[#0D1F4B]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0D1F4B]"
      />

      <HeroBanner
        heading="Book Lufthansa Airlines Flights & Exclusive Online Deals"
        subheading="Fly in comfort and style with Lufthansa Airlines. Compare fares, grab discounts, and call our 24/7 booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/lufthansa-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Lufthansa Airlines"
        airlineLogo="/images/logo/luf-logo.png"
        routes={lufthansaRoutes}
      />
      <LufthansaAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#0D1F4B]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default LufthansaAirlinesPage;

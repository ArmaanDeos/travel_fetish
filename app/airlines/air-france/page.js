import AirFranceContent from "@/components/Content/AirfranceContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Air France";

export const metadata = {
  title:
    "Air France Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book Air France flights online and experience premium travel with comfort, flexible fares, and exclusive offers. Compare ticket prices, reserve seats, and speak with our experts for instant bookings today!",
  keywords:
    "Air France Flights, Air France Booking, Air France Tickets, Book Air France Flights, Air France Reservations, Air France Flight Deals",
};

const airFranceRoutes = [
  {
    date: "07 Oct 2025 - 14 Oct 2025",
    fromCode: "CDG",
    fromCity: "Paris Charles de Gaulle",
    toCode: "JFK",
    toCity: "New York",
    price: "$620.00",
    duration: "8h 10m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AF 006",
  },
  {
    date: "15 Oct 2025 - 22 Oct 2025",
    fromCode: "CDG",
    fromCity: "Paris Charles de Gaulle",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$710.00",
    duration: "11h 30m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AF 072",
  },
  {
    date: "21 Oct 2025 - 28 Oct 2025",
    fromCode: "CDG",
    fromCity: "Paris Charles de Gaulle",
    toCode: "DEL",
    toCity: "New Delhi",
    price: "$550.00",
    duration: "8h 45m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AF 226",
  },
  {
    date: "28 Oct 2025 - 04 Nov 2025",
    fromCode: "CDG",
    fromCity: "Paris Charles de Gaulle",
    toCode: "NRT",
    toCity: "Tokyo Narita",
    price: "$940.00",
    duration: "12h 40m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AF 276",
  },
  {
    date: "05 Nov 2025 - 12 Nov 2025",
    fromCode: "CDG",
    fromCity: "Paris Charles de Gaulle",
    toCode: "DXB",
    toCity: "Dubai",
    price: "$480.00",
    duration: "6h 50m",
    stops: 0,
    baggage: "1 cabin bag + 2 checked bags",
    flightNumber: "AF 662",
  },
  {
    date: "12 Nov 2025 - 19 Nov 2025",
    fromCode: "CDG",
    fromCity: "Paris Charles de Gaulle",
    toCode: "MIA",
    toCity: "Miami",
    price: "$650.00",
    duration: "9h 15m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AF 090",
  },
];

const AirFrancePage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Air France Booking Desk"
        primaryBgClass="bg-[#002157]" // Air France Blue
        textColorClass="text-white"
        buttonColorClass="bg-[#E41C23]" // Air France Red
      />

      {/* Hero Banner */}
      <HeroBanner
        heading="Book Air France Flights & Exclusive Online Offers"
        subheading="Fly in comfort and style with Air France. Compare fares, reserve seats, and enjoy exclusive deals. Call our 24/7 Air France Booking Desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/air-france.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      {/* Top Routes */}
      <TopFlightRoutes
        airlineName="Air France"
        airlineLogo="/images/logo/af-logo.png"
        routes={airFranceRoutes}
      />

      {/* Air France Content */}
      <AirFranceContent phoneNumber="+1-866-750-4501" />

      {/* Footer */}
      <Footer />

      {/* Promo Modal */}
      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#002157]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default AirFrancePage;

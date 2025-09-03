import QatarAirwaysContent from "@/components/Content/QatarAirwaysContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Qatar Airways";

export const metadata = {
  title:
    "Qatar Airways Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book Qatar Airways flights online and enjoy world-class services, premium comfort, and exclusive deals. Compare fares, reserve tickets, and call our Qatar Airways booking desk today!",
  keywords:
    "Qatar Airways Flights, Qatar Airways Booking, Qatar Airways Tickets, Book Qatar Airways Flights, Qatar Airways Reservations, Qatar Airways Flight Deals",
};

const qatarRoutes = [
  {
    date: "06 Oct 2025 - 13 Oct 2025",
    fromCode: "DOH",
    fromCity: "Doha",
    toCode: "JFK",
    toCity: "New York",
    price: "$720.00",
    duration: "14h 05m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "QR 701",
  },
  {
    date: "12 Oct 2025 - 19 Oct 2025",
    fromCode: "DOH",
    fromCity: "Doha",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$790.00",
    duration: "16h 10m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "QR 739",
  },
  {
    date: "18 Oct 2025 - 25 Oct 2025",
    fromCode: "DOH",
    fromCity: "Doha",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$670.00",
    duration: "15h 05m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "QR 725",
  },
  {
    date: "24 Oct 2025 - 31 Oct 2025",
    fromCode: "DOH",
    fromCity: "Doha",
    toCode: "BOS",
    toCity: "Boston",
    price: "$640.00",
    duration: "13h 45m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "QR 743",
  },
  {
    date: "30 Oct 2025 - 06 Nov 2025",
    fromCode: "DOH",
    fromCity: "Doha",
    toCode: "LHR",
    toCity: "London Heathrow",
    price: "$520.00",
    duration: "7h 05m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "QR 11",
  },
  {
    date: "05 Nov 2025 - 12 Nov 2025",
    fromCode: "DOH",
    fromCity: "Doha",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$540.00",
    duration: "7h 40m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "QR 41",
  },
];

const QatarAirwaysPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Qatar Airways Booking Desk"
        primaryBgClass="bg-[#5C0A1D]"
        textColorClass="text-white"
        buttonColorClass="bg-[#5C0A1D]"
      />

      <HeroBanner
        heading="Book Qatar Airways Flights & Exclusive Online Deals"
        subheading="Experience world-class luxury with Qatar Airways. Compare fares, grab special offers, and call our 24/7 booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/qatar-airways.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Qatar Airways"
        airlineLogo="/images/logo/qat-logo.png"
        routes={qatarRoutes}
      />

      <QatarAirwaysContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#5C0A1D]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default QatarAirwaysPage;

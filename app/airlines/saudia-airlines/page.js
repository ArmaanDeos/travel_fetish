import SaudiaAirlinesContent from "@/components/Content/SaudiaContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Saudia Airlines";

export const metadata = {
  title:
    "Saudia Airlines Flights | Book Online with Travelfetish & Get Exclusive Deals",
  description:
    "Book Saudia Airlines flights online with Travelfetish and enjoy premium services, seamless bookings, and exclusive deals. Compare fares, reserve tickets, and call our Saudia booking desk today!",
  keywords:
    "Saudia Airlines Flights, Saudia Airlines Booking, Saudia Tickets, Book Saudia Flights, Saudia Reservations, Saudia Flight Deals, Travelfetish",
};

const saudiaRoutes = [
  {
    date: "08 Oct 2025 - 15 Oct 2025",
    fromCode: "JED",
    fromCity: "Jeddah",
    toCode: "JFK",
    toCity: "New York",
    price: "$720.00",
    duration: "13h 10m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "SV 35",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "RUH",
    fromCity: "Riyadh",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$890.00",
    duration: "16h 20m",
    stops: 1,
    baggage: "2 checked bags included",
    flightNumber: "SV 41",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "DMM",
    fromCity: "Dammam",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$780.00",
    duration: "14h 40m",
    stops: 1,
    baggage: "2 checked bags included",
    flightNumber: "SV 27",
  },
  {
    date: "25 Oct 2025 - 01 Nov 2025",
    fromCode: "JED",
    fromCity: "Jeddah",
    toCode: "LHR",
    toCity: "London Heathrow",
    price: "$650.00",
    duration: "6h 30m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "SV 117",
  },
  {
    date: "01 Nov 2025 - 08 Nov 2025",
    fromCode: "RUH",
    fromCity: "Riyadh",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$590.00",
    duration: "6h 10m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "SV 129",
  },
  {
    date: "06 Nov 2025 - 13 Nov 2025",
    fromCode: "JED",
    fromCity: "Jeddah",
    toCode: "FRA",
    toCity: "Frankfurt",
    price: "$610.00",
    duration: "6h 50m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "SV 171",
  },
];

const SaudiaAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Saudia Airlines Booking Desk"
        primaryBgClass="bg-[#006C35]"
        textColorClass="text-white"
        buttonColorClass="bg-[#006C35]"
      />

      <HeroBanner
        heading="Book Saudia Airlines Flights with Travelfetish & Save Big"
        subheading="Fly in comfort and style with Saudia Airlines. Compare fares, explore deals, and call Travelfetish's 24/7 booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/saudia-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Saudia Airlines"
        airlineLogo="/images/logo/sa-logo.png"
        routes={saudiaRoutes}
      />

      <SaudiaAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#006C35]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default SaudiaAirlinesPage;

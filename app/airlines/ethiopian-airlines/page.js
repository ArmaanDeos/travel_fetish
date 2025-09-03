import EthiopianAirlinesContent from "@/components/Content/EthiopianContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Ethiopian Airlines";

export const metadata = {
  title:
    "Ethiopian Airlines Flights | Book Online & Get Exclusive Deals - TravelFetish",
  description:
    "Book Ethiopian Airlines flights online with TravelFetish and enjoy premium services, seamless bookings, and exclusive deals. Compare fares, reserve tickets, and call our Ethiopian booking desk today!",
  keywords:
    "Ethiopian Airlines Flights, Ethiopian Airlines Booking, Ethiopian Airlines Tickets, Book Ethiopian Airlines Flights, Ethiopian Airlines Reservations, Ethiopian Flight Deals",
};

const ethiopianRoutes = [
  {
    date: "06 Oct 2025 - 13 Oct 2025",
    fromCode: "ADD",
    fromCity: "Addis Ababa",
    toCode: "JFK",
    toCity: "New York",
    price: "$650.00",
    duration: "16h 30m",
    stops: 1,
    baggage: "2 checked bags included",
    flightNumber: "ET 500",
  },
  {
    date: "12 Oct 2025 - 19 Oct 2025",
    fromCode: "ADD",
    fromCity: "Addis Ababa",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$720.00",
    duration: "19h 10m",
    stops: 1,
    baggage: "2 checked bags included",
    flightNumber: "ET 504",
  },
  {
    date: "18 Oct 2025 - 25 Oct 2025",
    fromCode: "ADD",
    fromCity: "Addis Ababa",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$690.00",
    duration: "17h 40m",
    stops: 1,
    baggage: "2 checked bags included",
    flightNumber: "ET 506",
  },
  {
    date: "24 Oct 2025 - 31 Oct 2025",
    fromCode: "ADD",
    fromCity: "Addis Ababa",
    toCode: "BOS",
    toCity: "Boston",
    price: "$670.00",
    duration: "16h 50m",
    stops: 1,
    baggage: "2 checked bags included",
    flightNumber: "ET 508",
  },
  {
    date: "30 Oct 2025 - 06 Nov 2025",
    fromCode: "ADD",
    fromCity: "Addis Ababa",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$450.00",
    duration: "7h 55m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "ET 734",
  },
  {
    date: "05 Nov 2025 - 12 Nov 2025",
    fromCode: "ADD",
    fromCity: "Addis Ababa",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$470.00",
    duration: "8h 10m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "ET 726",
  },
];

const EthiopianAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Ethiopian Airlines Booking Desk"
        primaryBgClass="bg-[#00843D]"
        textColorClass="text-white"
        buttonColorClass="bg-[#00843D]"
      />

      <HeroBanner
        heading="Book Ethiopian Airlines Flights & Exclusive Online Deals - TravelFetish"
        subheading="Fly comfortably with Ethiopian Airlines and TravelFetish. Compare fares, grab discounts, and call our 24/7 booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/ehiopian-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Ethiopian Airlines"
        airlineLogo="/images/logo/ethi-logo.png"
        routes={ethiopianRoutes}
      />
      <EthiopianAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#00843D]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default EthiopianAirlinesPage;

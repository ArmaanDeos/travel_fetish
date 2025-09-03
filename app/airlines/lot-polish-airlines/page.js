import LOTPolishAirlinesContent from "@/components/Content/LotPolishAirlinesContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "LOT Polish Airlines";

export const metadata = {
  title:
    "LOT Polish Airlines Flights | Book Online & Get Exclusive Deals - TravelFetish",
  description:
    "Book LOT Polish Airlines flights online with TravelFetish and enjoy premium services, seamless bookings, and exclusive deals. Compare fares, reserve tickets, and call our LOT Polish booking desk today!",
  keywords:
    "LOT Polish Airlines Flights, LOT Polish Booking, LOT Airlines Tickets, Book LOT Flights, LOT Reservations, LOT Flight Deals, TravelFetish",
};

const lotRoutes = [
  {
    date: "05 Oct 2025 - 12 Oct 2025",
    fromCode: "WAW",
    fromCity: "Warsaw",
    toCode: "JFK",
    toCity: "New York",
    price: "$580.00",
    duration: "9h 15m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "LO 26",
  },
  {
    date: "10 Oct 2025 - 17 Oct 2025",
    fromCode: "WAW",
    fromCity: "Warsaw",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$620.00",
    duration: "9h 35m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "LO 3",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "WAW",
    fromCity: "Warsaw",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$710.00",
    duration: "12h 20m",
    stops: 1,
    baggage: "1 checked bag included",
    flightNumber: "LO 21",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "WAW",
    fromCity: "Warsaw",
    toCode: "YYZ",
    toCity: "Toronto",
    price: "$640.00",
    duration: "9h 50m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "LO 45",
  },
  {
    date: "26 Oct 2025 - 02 Nov 2025",
    fromCode: "WAW",
    fromCity: "Warsaw",
    toCode: "LHR",
    toCity: "London Heathrow",
    price: "$210.00",
    duration: "2h 40m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "LO 279",
  },
  {
    date: "03 Nov 2025 - 10 Nov 2025",
    fromCode: "WAW",
    fromCity: "Warsaw",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$230.00",
    duration: "2h 35m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "LO 331",
  },
];

const LOTPolishPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="LOT Polish Airlines Booking Desk - TravelFetish"
        primaryBgClass="bg-[#003d8f]"
        textColorClass="text-white"
        buttonColorClass="bg-[#003d8f]"
      />

      <HeroBanner
        heading="Book LOT Polish Airlines Flights & Exclusive Online Deals - TravelFetish"
        subheading="Fly between Europe, the USA, and beyond with LOT Polish Airlines. Compare fares, access special offers, and call our 24/7 TravelFetish booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/lot-polish-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="LOT Polish Airlines"
        airlineLogo="/images/logo/lot-logo.png"
        routes={lotRoutes}
      />
      <LOTPolishAirlinesContent phoneNumber="+1-866-750-4501" />
      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#003d8f]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default LOTPolishPage;

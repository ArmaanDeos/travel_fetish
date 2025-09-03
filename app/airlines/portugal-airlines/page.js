import TAPPortugalContent from "@/components/Content/TapPortugalContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "TAP Portugal";

export const metadata = {
  title:
    "TAP Portugal Flights | Book Online & Get Exclusive Deals - TravelFetish",
  description:
    "Book TAP Portugal flights online with TravelFetish and enjoy premium services, seamless bookings, and exclusive deals. Compare fares, reserve tickets, and call our TAP Portugal booking desk today!",
  keywords:
    "TAP Portugal Flights, TAP Portugal Booking, TAP Portugal Tickets, Book TAP Flights, TAP Portugal Reservations, TAP Flight Deals, TravelFetish",
};

const tapRoutes = [
  {
    date: "05 Oct 2025 - 12 Oct 2025",
    fromCode: "LIS",
    fromCity: "Lisbon",
    toCode: "JFK",
    toCity: "New York",
    price: "$520.00",
    duration: "7h 20m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "TP 11",
  },
  {
    date: "10 Oct 2025 - 17 Oct 2025",
    fromCode: "LIS",
    fromCity: "Lisbon",
    toCode: "BOS",
    toCity: "Boston",
    price: "$540.00",
    duration: "6h 55m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "TP 203",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "LIS",
    fromCity: "Lisbon",
    toCode: "MIA",
    toCity: "Miami",
    price: "$610.00",
    duration: "9h 10m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "TP 46",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "LIS",
    fromCity: "Lisbon",
    toCode: "SFO",
    toCity: "San Francisco",
    price: "$720.00",
    duration: "11h 05m",
    stops: 1,
    baggage: "1 checked bag included",
    flightNumber: "TP 223",
  },
  {
    date: "26 Oct 2025 - 02 Nov 2025",
    fromCode: "LIS",
    fromCity: "Lisbon",
    toCode: "LHR",
    toCity: "London Heathrow",
    price: "$210.00",
    duration: "2h 20m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "TP 104",
  },
  {
    date: "03 Nov 2025 - 10 Nov 2025",
    fromCode: "LIS",
    fromCity: "Lisbon",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$230.00",
    duration: "2h 30m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "TP 130",
  },
];

const TapPortugalPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="TAP Portugal Booking Desk - TravelFetish"
        primaryBgClass="bg-[#009639]"
        textColorClass="text-white"
        buttonColorClass="bg-[#009639]"
      />

      <HeroBanner
        heading="Book TAP Portugal Flights & Exclusive Online Deals - TravelFetish"
        subheading="Fly between Europe and the Americas with TAP Portugal. Compare fares, access special offers, and call our 24/7 TravelFetish booking desk for fast reservations."
        showForm={true}
        imagePath="/images/airlines/tap-potugal-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="TAP Portugal"
        airlineLogo="/images/logo/tap-logo.png"
        routes={tapRoutes}
      />
      <TAPPortugalContent phoneNumber="+1-866-750-4501" />
      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#009639]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default TapPortugalPage;

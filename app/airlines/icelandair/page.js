import IcelandAirlinesContent from "@/components/Content/IcelandairContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Icelandair";

export const metadata = {
  title:
    "Icelandair Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book Icelandair flights online and enjoy seamless bookings, premium services, and exclusive deals. Compare fares, reserve tickets, and call our Icelandair booking desk today!",
  keywords:
    "Icelandair Flights, Icelandair Airlines Booking, Icelandair Tickets, Book Icelandair Flights, Icelandair Reservations, Icelandair Flight Deals",
};

const icelandAirRoutes = [
  {
    date: "08 Oct 2025 - 15 Oct 2025",
    fromCode: "KEF",
    fromCity: "Reykjavik",
    toCode: "JFK",
    toCity: "New York",
    price: "$590.00",
    duration: "6h 00m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "FI 615",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "KEF",
    fromCity: "Reykjavik",
    toCode: "SEA",
    toCity: "Seattle",
    price: "$650.00",
    duration: "7h 20m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "FI 681",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "KEF",
    fromCity: "Reykjavik",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$610.00",
    duration: "6h 30m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "FI 843",
  },
  {
    date: "26 Oct 2025 - 02 Nov 2025",
    fromCode: "KEF",
    fromCity: "Reykjavik",
    toCode: "BOS",
    toCity: "Boston",
    price: "$580.00",
    duration: "5h 40m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "FI 631",
  },
  {
    date: "02 Nov 2025 - 09 Nov 2025",
    fromCode: "KEF",
    fromCity: "Reykjavik",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$310.00",
    duration: "3h 30m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "FI 542",
  },
  {
    date: "10 Nov 2025 - 17 Nov 2025",
    fromCode: "KEF",
    fromCity: "Reykjavik",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$330.00",
    duration: "3h 05m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "FI 506",
  },
];

const IcelandAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Icelandair Booking Desk"
        primaryBgClass="bg-[#0D1F4B]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0D1F4B]"
      />

      <HeroBanner
        heading="Book Icelandair Flights & Exclusive Online Deals"
        subheading="Fly in comfort and style with Icelandair. Compare fares, grab discounts, and call our 24/7 booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/icelandair-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Icelandair"
        airlineLogo="/images/logo/ice-logo.png"
        routes={icelandAirRoutes}
      />
      <IcelandAirlinesContent phoneNumber="+1-866-750-4501" />
      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#0D1F4B]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default IcelandAirlinesPage;

import AlaskaAirlinesContent from "@/components/Content/AlaskaAirlinesContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Alaska Airlines";

export const metadata = {
  title:
    "Alaska Airlines Flights | Book Online & Get Exclusive Deals - TravelFetish",
  description:
    "Book Alaska Airlines flights online with TravelFetish and enjoy world-class services, seamless booking, and unbeatable deals. Compare fares, grab exclusive discounts, and call our Alaska Airlines booking desk today!",
  keywords:
    "Alaska Airlines Flights, Alaska Airlines Booking, Alaska Airlines Tickets, Book Alaska Flights, Alaska Airlines Reservations, Alaska Flight Deals, TravelFetish",
};

const alaskaRoutes = [
  {
    date: "05 Oct 2025 - 12 Oct 2025",
    fromCode: "SEA",
    fromCity: "Seattle",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$185.00",
    duration: "2h 45m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "AS 112",
  },
  {
    date: "10 Oct 2025 - 17 Oct 2025",
    fromCode: "SFO",
    fromCity: "San Francisco",
    toCode: "JFK",
    toCity: "New York",
    price: "$320.00",
    duration: "5h 30m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "AS 451",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "PDX",
    fromCity: "Portland",
    toCode: "HNL",
    toCity: "Honolulu",
    price: "$410.00",
    duration: "6h 20m",
    stops: 0,
    baggage: "1 checked bag included",
    flightNumber: "AS 889",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "ANC",
    fromCity: "Anchorage",
    toCode: "ORD",
    toCity: "Chicago O'Hare",
    price: "$540.00",
    duration: "7h 15m",
    stops: 1,
    baggage: "1 checked bag included",
    flightNumber: "AS 650",
  },
  {
    date: "26 Oct 2025 - 02 Nov 2025",
    fromCode: "SEA",
    fromCity: "Seattle",
    toCode: "DCA",
    toCity: "Washington DC",
    price: "$295.00",
    duration: "5h 10m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "AS 103",
  },
  {
    date: "03 Nov 2025 - 10 Nov 2025",
    fromCode: "SEA",
    fromCity: "Seattle",
    toCode: "MEX",
    toCity: "Mexico City",
    price: "$375.00",
    duration: "6h 25m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "AS 701",
  },
];

const AlaskaAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Alaska Airlines Booking Desk - TravelFetish"
        primaryBgClass="bg-[#00385D]"
        textColorClass="text-white"
        buttonColorClass="bg-[#00385D]"
      />

      <HeroBanner
        heading="Book Alaska Airlines Flights & Exclusive Online Deals - TravelFetish"
        subheading="Fly across the U.S., Mexico, Canada, and Hawaii with Alaska Airlines. Compare fares, unlock exclusive deals, and call our 24/7 TravelFetish booking desk for quick reservations."
        showForm={true}
        imagePath="/images/airlines/alaska-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Alaska Airlines"
        airlineLogo="/images/logo/als-logo.png"
        routes={alaskaRoutes}
      />
      <AlaskaAirlinesContent phoneNumber="+1-866-750-4501" />
      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#00385D]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default AlaskaAirlinesPage;

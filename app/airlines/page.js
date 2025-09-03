import AirlinesList from "@/components/AirlinesList";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "All Airlines - Book Flights Online | TravelFetish",
  description:
    "Explore top airlines with TravelFetish. Find exclusive flight deals, check fares, and book your tickets with major international and domestic airlines easily.",
};

export default function AirlinesPage() {
  return (
    <>
      <Header />
      <AirlinesList />
      <Footer />
    </>
  );
}

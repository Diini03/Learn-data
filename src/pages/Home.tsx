import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PropertyListings from "@/components/PropertyListings";
import Countries from "@/components/Countries";
import About from "@/components/About";
import LatestProperties from "@/components/LatestProperties";
import FindPlace from "@/components/FindPlace";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main className="relative">
        <Hero />
        <PropertyListings />
        <Countries />
        <About />
        <LatestProperties />
        <FindPlace />
      </main>
      <Footer />
    </div>
  );
};

export default Home;

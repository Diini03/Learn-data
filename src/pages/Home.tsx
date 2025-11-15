import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PropertyListings from "@/components/PropertyListings";
import Countries from "@/components/Countries";
import About from "@/components/About";
import Background3D from "@/components/Background3D";

const Home = () => {
  return (
    <div className="relative min-h-screen">
      <Background3D />
      <Header />
      <main className="relative z-10">
        <Hero />
        <PropertyListings />
        <Countries />
        <About />
      </main>
    </div>
  );
};

export default Home;

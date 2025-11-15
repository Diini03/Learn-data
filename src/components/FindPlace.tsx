import { Button } from "@/components/ui/button";

const FindPlace = () => {
  return (
    <section className="relative py-32 px-6 bg-[#1A4B6D] text-white overflow-hidden">
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container mx-auto relative z-10 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          Find Best Place For Living
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
          Spend vacations in best hotels and resorts find the great place of your choice using different searching options.
        </p>
        <Button 
          variant="outline" 
          size="lg"
          className="border-white text-white hover:bg-white hover:text-[#1A4B6D]"
        >
          Contact Us
        </Button>
      </div>
    </section>
  );
};

export default FindPlace;

import { Card } from "@/components/ui/card";
import america from "@/assets/america.jpg";
import spain from "@/assets/spain.jpg";
import london from "@/assets/london.jpg";
import france from "@/assets/france.jpg";

const countries = [
  { name: "AMERICA", image: america, color: "from-blue-500/20 to-transparent" },
  { name: "SPAIN", image: spain, color: "from-orange-500/20 to-transparent" },
  { name: "LONDON", image: london, color: "from-gray-500/20 to-transparent" },
  { name: "FRANCE", image: france, color: "from-cyan-500/20 to-transparent" },
];

const Countries = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl font-bold mb-4">
            We are available in many well-known countries
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, index) => (
            <Card
              key={country.name}
              className="relative overflow-hidden group cursor-pointer border-0 animate-fade-in hover:shadow-2xl transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-80">
                <img
                  src={country.image}
                  alt={country.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${country.color}`} />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                    {country.name}
                  </h3>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Countries;

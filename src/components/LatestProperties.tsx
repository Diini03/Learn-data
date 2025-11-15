import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Maximize } from "lucide-react";

const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400",
    tag: "Hot offer",
    location: "Washington",
    sqft: "12000",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
    location: "Washington",
    sqft: "12000",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400",
    tag: "Hot offer",
    location: "Washington",
    sqft: "12000",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400",
    location: "Washington",
    sqft: "12000",
  },
];

const LatestProperties = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Letest Properties of Rent</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Proin sodales ultrices nulla blandit volutpat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {properties.map((property) => (
            <Card
              key={property.id}
              className="group overflow-hidden bg-card hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={property.image}
                  alt={property.location}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {property.tag && (
                  <div className="absolute top-4 left-4 bg-[#5B6B8C] text-white px-3 py-1 text-xs font-semibold rounded">
                    {property.tag}
                  </div>
                )}
                <Button
                  variant="outline"
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-transparent border-white text-white hover:bg-white hover:text-foreground"
                >
                  View Detail
                </Button>
              </div>

              <div className="p-4 bg-[#2D3E52] text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize className="w-4 h-4" />
                    <span className="text-sm">{property.sqft}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="text-sm text-muted-foreground">Frame 105</div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="w-10 h-10">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
            <Button size="icon" className="w-10 h-10 bg-primary">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestProperties;

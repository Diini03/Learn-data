import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BedDouble, Bath, Maximize, Heart } from "lucide-react";
import property1 from "@/assets/property1.jpg";
import property2 from "@/assets/property2.jpg";
import property3 from "@/assets/property3.jpg";
import property4 from "@/assets/property4.jpg";
import property5 from "@/assets/property5.jpg";
import property6 from "@/assets/property6.jpg";

const properties = [
  {
    id: 1,
    image: property1,
    price: "$2,095",
    name: "Palm Harbor",
    address: "2699 Green Valley, Highland Lake, FL",
    beds: 3,
    baths: 2,
    sqft: "5x7 m²",
    tag: "POPULAR",
  },
  {
    id: 2,
    image: property2,
    price: "$2,700",
    name: "Beverly Springfield",
    address: "2821 Lake Sevilla, Palm Harbor, TX",
    beds: 4,
    baths: 2,
    sqft: "6x7.5 m²",
    tag: "NEW LISTING",
  },
  {
    id: 3,
    image: property3,
    price: "$4,550",
    name: "Faulkner Ave",
    address: "909 Woodland St, Michigan, IN",
    beds: 4,
    baths: 3,
    sqft: "8x10 m²",
    tag: "BEST DEALS",
  },
  {
    id: 4,
    image: property4,
    price: "$1,950",
    name: "St. Crystal",
    address: "210 US Highway, Highland Lake, FL",
    beds: 3,
    baths: 2,
    sqft: "5x7 m²",
  },
  {
    id: 5,
    image: property5,
    price: "$1,850",
    name: "Cove Red",
    address: "243 Curlew Road, Palm Harbor, TX",
    beds: 2,
    baths: 1,
    sqft: "5x7 m²",
  },
  {
    id: 6,
    image: property6,
    price: "$1,950",
    name: "Tarpon Bay",
    address: "103 Lake Shores, Michigan, IN",
    beds: 3,
    baths: 2,
    sqft: "5x7 m²",
  },
];

const PropertyListings = () => {
  const [activeFilter, setActiveFilter] = useState("rent");

  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl font-bold mb-4">Based on your location</h2>
          <p className="text-muted-foreground">
            Some of our picked properties near your location.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex gap-2">
            <Button
              variant={activeFilter === "rent" ? "default" : "outline"}
              onClick={() => setActiveFilter("rent")}
              className="transition-all duration-300"
            >
              🏠 Rent
            </Button>
            <Button
              variant={activeFilter === "buy" ? "default" : "outline"}
              onClick={() => setActiveFilter("buy")}
              className="transition-all duration-300"
            >
              💰 Buy
            </Button>
            <Button
              variant={activeFilter === "sell" ? "default" : "outline"}
              onClick={() => setActiveFilter("sell")}
              className="transition-all duration-300"
            >
              🏷️ Sell
            </Button>
          </div>

          <div className="flex gap-2 items-center">
            <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              className="px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {properties.map((property, index) => (
            <Card
              key={property.id}
              className="overflow-hidden group hover:shadow-2xl transition-all duration-500 animate-fade-in border-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {property.tag && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    {property.tag}
                  </Badge>
                )}
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-2xl font-bold text-primary mb-1">{property.price}</p>
                    <h3 className="text-xl font-semibold">{property.name}</h3>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{property.address}</p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4">
                  <div className="flex items-center gap-1">
                    <BedDouble className="w-4 h-4" />
                    <span>{property.beds}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span>{property.baths}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    <span>{property.sqft}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="hover:scale-105 transition-transform">
            Load more properties
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PropertyListings;

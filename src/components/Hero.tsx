import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroBuilding from "@/assets/hero-building.jpg";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Buy, rent, or sell your property easily
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              A great platform to buy, sell, or even rent your properties without any commisions.
            </p>
            
            <Button size="lg" className="animate-pulse">
              Discover More
            </Button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-primary">300+</h3>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-primary">500+</h3>
                <p className="text-sm text-muted-foreground">Years since open</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-primary">20+</h3>
                <p className="text-sm text-muted-foreground">Awards winning</p>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img 
                src={heroBuilding} 
                alt="Modern building" 
                className="w-full h-[600px] object-cover"
              />
              
              {/* Floating Card */}
              <Card className="absolute bottom-8 left-8 p-6 bg-primary text-primary-foreground shadow-xl animate-float">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Project</p>
                    <p className="text-2xl font-bold">25</p>
                  </div>
                  <div className="border-l border-primary-foreground/20 pl-4 ml-4">
                    <p className="text-sm opacity-90">Operated</p>
                  </div>
                </div>
                <p className="text-xs mt-3 opacity-80">
                  It is a great platform to buy, sell and even rent the property
                  without any commision.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

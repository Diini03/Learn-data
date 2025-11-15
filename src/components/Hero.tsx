import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroBuilding from "@/assets/hero-building.jpg";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden bg-[#2D2D2D]">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
              Buy, rent, or sell your property easily
            </h1>
            <p className="text-lg text-white/80 max-w-md">
              A great platform to buy, sell, or even rent your properties without any commisions.
            </p>
            
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Discover More
            </Button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-primary">300+</h3>
                <p className="text-sm text-white/70">Happy Client</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-primary">900+</h3>
                <p className="text-sm text-white/70">Rents all over the</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-primary">20+</h3>
                <p className="text-sm text-white/70">Awards Winning</p>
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
              <Card className="absolute bottom-8 left-8 right-8 p-6 bg-primary text-primary-foreground shadow-xl animate-float">
                <div className="flex items-start gap-4 mb-3">
                  <div className="flex-1">
                    <p className="text-sm font-semibold mb-1">General Project</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-4xl font-bold">25</p>
                      <p className="text-sm">Years Operated</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <p className="text-xs opacity-90 leading-relaxed">
                  As a trusted general project that has been operating for 25 years, our commitment is always to prioritize our client satisfaction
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

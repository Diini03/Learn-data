import team from "@/assets/team.jpg";

const About = () => {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative animate-fade-in">
            <div className="absolute -left-4 -top-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={team}
                alt="Our team"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative dots */}
            <div className="absolute -right-8 top-1/2 w-24 h-24 grid grid-cols-4 gap-2 opacity-20">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-primary" />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 animate-slide-up">
            <h2 className="text-4xl font-bold">About us</h2>
            <p className="text-muted-foreground leading-relaxed">
              We are a real estate company that provides the easiest way to buy and sell your dream home.
              Our company has been trusted by the best and has won the competition by providing the best 
              service in its kind. Which you will not get in other places. So come on, don't let you miss 
              the opportunity to make your dream come true.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We have a consultation with clients at the beginning about their dream homes. Everything 
              they want is noted. After that, we present it. Whether it's dream homes, renovations, or 
              buying and selling, we do our best for our clients' satisfaction. We will not stop until you 
              are affected and they do appreciate our attitude so far.
            </p>
            <div className="pt-4">
              <div className="inline-block px-6 py-3 bg-primary/10 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <span className="font-bold text-primary text-2xl">10+ </span>
                  years of experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

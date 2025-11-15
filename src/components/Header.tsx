import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2D2D2D] border-b border-white/10">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-white hover:text-primary transition-colors">
          Logo
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className="text-white hover:text-primary transition-colors">
            Rent
          </NavLink>
          <NavLink to="/" className="text-white hover:text-primary transition-colors">
            Buy
          </NavLink>
          <NavLink to="/" className="text-white hover:text-primary transition-colors">
            Sell
          </NavLink>
          <button className="flex items-center gap-1 text-white hover:text-primary transition-colors">
            Manage Property
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1 text-white hover:text-primary transition-colors">
            Resources
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="outline" size="default" className="border-white/20 text-white hover:bg-white/10">
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button size="default" className="bg-primary hover:bg-primary/90">
              Sign up
            </Button>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;

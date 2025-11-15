import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
          MABPALRATY
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className="text-foreground hover:text-primary transition-colors">
            Home
          </NavLink>
          <NavLink to="/" className="text-foreground hover:text-primary transition-colors">
            About
          </NavLink>
          <NavLink to="/" className="text-foreground hover:text-primary transition-colors">
            Buy
          </NavLink>
          <NavLink to="/" className="text-foreground hover:text-primary transition-colors">
            Sell
          </NavLink>
          <button className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
            Manage Property
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-1 text-foreground hover:text-primary transition-colors">
            Resources
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="outline" size="default">
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button size="default">
              Sign up
            </Button>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;

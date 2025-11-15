import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Logo */}
          <div>
            <Link to="/" className="text-xl font-bold">
              Logo
            </Link>
          </div>

          {/* Sell a Home */}
          <div>
            <h3 className="font-bold mb-4">SELL A HOME</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Request an offer</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Pricing</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Reviews</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Stories</Link></li>
            </ul>
          </div>

          {/* Buy, Rent and Sell */}
          <div>
            <h3 className="font-bold mb-4">BUY, RENT AND SELL</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Buy and sell properties</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Rent home</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Builder trade-up</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-bold mb-4">ABOUT</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Company</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">How it works</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Investors</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold mb-4">RESOURCES</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Blog</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Guides</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">FAQ</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Help Center</Link></li>
            </ul>
          </div>
        </div>

        {/* Buy a Home */}
        <div className="grid md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-border">
          <div>
            <h3 className="font-bold mb-4">BUY A HOME</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Buy</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Finance</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">TERMS & PRIVACY</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Trust & Safety</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
              <li><Link to="/" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">©2025 Logo. All rights reserved</p>
          
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

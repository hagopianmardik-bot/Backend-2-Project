import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="text-xl md:text-2xl font-light tracking-widest uppercase">
          Atelier
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'text-foreground' : ''}`}
          >
            Shop
          </Link>
          <Link 
            to="/admin" 
            className={`nav-link ${isActive('/admin') ? 'text-foreground' : ''}`}
          >
            Admin
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-4">
            <Link 
              to="/" 
              className={`nav-link py-2 ${isActive('/') ? 'text-foreground' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link 
              to="/admin" 
              className={`nav-link py-2 ${isActive('/admin') ? 'text-foreground' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Admin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;

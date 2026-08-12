import { useLocation } from "wouter";
import logo from "@/assets/logo.png";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: "/", label: "HOME" },
    { to: "/services", label: "WHAT WE DO" },
    { to: "/for-sale", label: "FOR SALE" },
    { to: "/contact", label: "CONTACT" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="w-full flex items-center justify-between h-20 px-6 md:px-12">
        {/* Logo on the left */}
        <a href="/" className="flex items-center gap-3 flex-shrink-0">
          <img src={logo} alt="Clintergate Contracting" className="h-16 w-16 object-contain" />
          <div className="hidden sm:block">
            <span className="font-display text-lg font-semibold text-foreground leading-tight block">
              Clintergate Contracting
            </span>
          </div>
        </a>

        {/* Desktop navigation on the right */}
        <div className="hidden md:flex items-center gap-12">
          {links.map((link) => (
            <a
              key={link.to}
              href={link.to}
              className={`font-body text-sm tracking-widest font-medium transition-colors duration-200 ${
                isActive(link.to)
                  ? "text-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle on the right */}
        <button
          className="md:hidden text-foreground flex-shrink-0"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border px-6 pb-6">
          {links.map((link) => (
            <a
              key={link.to}
              href={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 font-body text-sm tracking-widest font-medium ${
                isActive(link.to)
                  ? "text-foreground font-bold"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

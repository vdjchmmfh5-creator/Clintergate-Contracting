import { Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-xl font-semibold mb-4">Clintergate Contracting</h3>
            <p className="font-body text-sm opacity-80 leading-relaxed">
              Smallholding &amp; paddock contracting specialists. Est. 2026.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-medium mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a href="/" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Home</a>
              <a href="/services" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">What We Do</a>
              <a href="/for-sale" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">For Sale</a>
              <a href="/contact" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Contact</a>
              <a href="/terms-and-conditions" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Terms & Conditions</a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-medium mb-4">Get in Touch</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:07584128327" className="flex items-center gap-2 font-body text-sm opacity-80 hover:opacity-100 transition-opacity">
                <Phone size={16} />
                07584 128327
              </a>
              <a href="mailto:info@clintergatecontracting.com" className="flex items-center gap-2 font-body text-sm opacity-80 hover:opacity-100 transition-opacity">
                <Mail size={16} />
                clintergatecontracting.com
              </a>
            </div>
          </div>
        </div>

        <div className="text-center py-4 border-t border-primary-foreground/20 mt-8">
          <p className="font-body text-sm opacity-60">
            Other Aspects of Clintergate &nbsp;
            <a href="https://clintergatefarm.com" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity underline">
              clintergatefarm.com
            </a>
          </p>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="font-body text-xs opacity-60">
            © {new Date().getFullYear()} Clintergate Contracting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

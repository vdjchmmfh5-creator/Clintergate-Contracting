import { Phone, Mail } from "lucide-react";
import { useScrollFade } from "@/hooks/use-scroll-fade";

const Contact = () => {
  const headerRef = useScrollFade();
  const contentRef = useScrollFade();

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section ref={headerRef} className="py-24 px-6 bg-secondary">
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contact Us
          </h1>
          <p className="font-body text-muted-foreground text-lg leading-relaxed">
            Get in touch to discuss your requirements or to request a free, no-obligation quote. We cover Norfolk and Suffolk.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section ref={contentRef} className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Details */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-8">
                Get in Touch
              </h2>

              <div className="flex flex-col gap-8">
                <a href="tel:07584128327" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-accent" size={20} />
                  </div>
                  <div>
                    <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide mb-1">Phone</h3>
                    <p className="font-body text-muted-foreground group-hover:text-foreground transition-colors">07584 128327</p>
                  </div>
                </a>

                <a href="mailto:info@clintergatecontracting.com" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-accent" size={20} />
                  </div>
                  <div>
                    <h3 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide mb-1">Email</h3>
                    <p className="font-body text-muted-foreground group-hover:text-foreground transition-colors">clintergatecontracting.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Message prompt */}
            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">We'd Love to Hear From You</h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                Whether you need a single service or a complete contracting package, we're here to help. Give us a call or drop us an email and we'll get back to you as soon as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:07584128327" className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded">
                  <Phone size={16} />
                  Call Now
                </a>
                <a href="mailto:info@clintergatecontracting.com" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded">
                  <Mail size={16} />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

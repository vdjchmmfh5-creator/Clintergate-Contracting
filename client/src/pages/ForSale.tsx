import { Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useScrollFade } from "@/hooks/use-scroll-fade";
import { trpc } from "@/lib/trpc";

const ForSale = () => {
  const headerRef = useScrollFade();
  const contentRef = useScrollFade();
  const { data: listings = [], isLoading } = trpc.listings.list.useQuery();

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section ref={headerRef} className="py-24 px-6 bg-secondary">
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            For Sale
          </h1>
          <p className="font-body text-muted-foreground text-lg leading-relaxed">
            Surplus stock from our contracting work. Get in touch to arrange collection or delivery.
          </p>
        </div>
      </section>

      {/* Listings */}
      <section ref={contentRef} className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          {isLoading ? (
            <p className="text-center text-muted-foreground font-body">Loading listings...</p>
          ) : listings.length === 0 ? (
            <p className="text-center text-muted-foreground font-body">No items currently listed. Check back soon!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {listings.map((listing: any) => (
                <div
                  key={listing.id}
                  className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
                >
                  {listing.imageUrl && (
                    <img
                      src={listing.imageUrl}
                      alt={listing.title}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h2 className="font-display text-xl font-semibold text-foreground">
                        {listing.title}
                      </h2>
                      {!listing.inStock && (
                        <Badge variant="destructive" className="flex-shrink-0">
                          Out of Stock
                        </Badge>
                      )}
                    </div>

                    {listing.description && (
                      <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                        {listing.description}
                      </p>
                    )}

                    {listing.priceLabel && (
                      <p className="font-display text-lg font-bold text-foreground mb-4">
                        {listing.priceLabel}
                      </p>
                    )}

                    <a
                      href="mailto:info@clintergatecontracting.com"
                      className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded w-full"
                    >
                      <Mail size={16} />
                      Enquire
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Contact prompt */}
          <div className="mt-16 text-center bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-3">
              Interested?
            </h2>
            <p className="font-body text-muted-foreground mb-6">
              Give us a call or email to check availability and arrange collection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:07584128327"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded"
              >
                <Phone size={16} />
                07584 128327
              </a>
              <a
                href="mailto:info@clintergatecontracting.com"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded"
              >
                <Mail size={16} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ForSale;

import { useState } from "react";
// Using regular anchor tags instead of Link for wouter compatibility
import logo from "@/assets/logo.png";
import { ArrowRight, ArrowLeft, Wheat, CircleDot, Scissors, Rows3, FlaskConical, Star, Quote } from "lucide-react";
import { useScrollFade } from "@/hooks/use-scroll-fade";
import { useReviews } from "@/hooks/use-reviews";

const allServices = [
  {
    icon: Scissors,
    title: "Flail Mowing",
    desc: "Paddock topping and pasture management to keep your land tidy and encourage healthy regrowth.",
  },
  {
    icon: Wheat,
    title: "Hay Making",
    desc: "Mowing, teddering, and rowing your hay to perfection. You'll need to source a hay baler for the final stage, but we handle all the preparation work to get your hay ready.",
  },
  {
    icon: CircleDot,
    title: "Rolling",
    desc: "Paddock and field rolling to level ground, push stones down and promote a strong, even sward.",
  },
  {
    icon: Rows3,
    title: "Chain Harrowing",
    desc: "Break up droppings, remove thatch, and aerate the soil — essential spring and autumn paddock care.",
  },
  {
    icon: FlaskConical,
    title: "Seed & Fertiliser Spreading",
    desc: "Boost grass growth, overseed bare patches, and improve pasture quality for better grazing.",
  },
];

const Index = () => {
  const introRef = useScrollFade();
  const servicesRef = useScrollFade();
  const ctaRef = useScrollFade();
  const reviewsRef = useScrollFade();
  const { reviews } = useReviews();
  const latestReviews = reviews.slice(0, 3);

  const [serviceIndex, setServiceIndex] = useState(0);

  const prevService = () =>
    setServiceIndex((i) => (i === 0 ? allServices.length - 1 : i - 1));
  const nextService = () =>
    setServiceIndex((i) => (i === allServices.length - 1 ? 0 : i + 1));

  const currentService = allServices[serviceIndex];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-20">
        <div className="bg-background py-8 md:py-12 text-center px-6 animate-fade-in">
          <div className="mx-auto -mb-10 w-64 h-64 md:w-96 md:h-96 flex items-center justify-center">
            <img
              src={logo}
              alt="Clintergate Contracting"
              className="w-full h-full object-contain mix-blend-multiply drop-shadow-none"
              style={{ filter: "contrast(1.05)" }}
            />
          </div>
          <h1 className="sr-only">Clintergate Contracting</h1>
          <p className="font-body text-base md:text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Smallholding contracting specialists — paddock care, hay making &amp; land management with compact machinery.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded"
          >
            Get in Touch
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section ref={introRef} className="py-24 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Smallholding Specialists
          </h2>
          <p className="font-body text-muted-foreground text-lg leading-relaxed">
            Clintergate Contracting provides professional land care services tailored to
            smallholdings, horse paddocks, and small-scale farms. Using compact machinery
            suited to smaller fields, we deliver the same quality as the big contractors —
            without the heavy footprint.
          </p>
        </div>
      </section>

      {/* Services Carousel */}
      <section ref={servicesRef} className="py-24 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-16">
            What We Do
          </h2>
          <div className="relative flex items-center gap-4">
            <button
              onClick={prevService}
              className="shrink-0 w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent/10 transition-colors z-10"
              aria-label="Previous service"
            >
              <ArrowLeft size={18} className="text-foreground" />
            </button>

            <div className="flex-1 relative overflow-hidden">
              <div className="flex items-stretch gap-4">
                {/* Previous card (peeking) */}
                <div className="hidden md:flex shrink-0 w-32 opacity-30 scale-95 transition-all duration-500">
                  <div className="bg-card p-6 rounded-lg text-center flex flex-col items-center justify-center w-full">
                    {(() => {
                      const prevIdx = serviceIndex === 0 ? allServices.length - 1 : serviceIndex - 1;
                      const PrevIcon = allServices[prevIdx].icon;
                      return (
                        <>
                          <div className="w-10 h-10 mx-auto mb-3 bg-accent/10 rounded-full flex items-center justify-center">
                            <PrevIcon className="text-accent" size={20} />
                          </div>
                          <h3 className="font-display text-sm font-semibold text-foreground">{allServices[prevIdx].title}</h3>
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Current card */}
                <div className="flex-1 bg-card p-8 rounded-lg text-center min-h-[220px] flex flex-col items-center justify-center transition-all duration-500">
                  <div className="w-14 h-14 mx-auto mb-6 bg-accent/10 rounded-full flex items-center justify-center">
                    <currentService.icon className="text-accent" size={28} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {currentService.title}
                  </h3>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    {currentService.desc}
                  </p>
                </div>

                {/* Next card (peeking) */}
                <div className="hidden md:flex shrink-0 w-32 opacity-30 scale-95 transition-all duration-500">
                  <div className="bg-card p-6 rounded-lg text-center flex flex-col items-center justify-center w-full">
                    {(() => {
                      const nextIdx = serviceIndex === allServices.length - 1 ? 0 : serviceIndex + 1;
                      const NextIcon = allServices[nextIdx].icon;
                      return (
                        <>
                          <div className="w-10 h-10 mx-auto mb-3 bg-accent/10 rounded-full flex items-center justify-center">
                            <NextIcon className="text-accent" size={20} />
                          </div>
                          <h3 className="font-display text-sm font-semibold text-foreground">{allServices[nextIdx].title}</h3>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={nextService}
              className="shrink-0 w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent/10 transition-colors z-10"
              aria-label="Next service"
            >
              <ArrowRight size={18} className="text-foreground" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {allServices.map((_, i) => (
              <button
                key={i}
                onClick={() => setServiceIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === serviceIndex ? "bg-accent" : "bg-border"
                }`}
                aria-label={`Go to service ${i + 1}`}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/services"
              className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-widest text-foreground font-medium hover:text-accent transition-colors"
            >
              View All Services
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section ref={reviewsRef} className="py-24 px-6">
        <div className="container mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-16">
            What Our Customers Say
          </h2>
          {latestReviews.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {latestReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-card p-8 rounded-lg border border-border relative"
                  >
                    <Quote className="text-accent/20 absolute top-4 right-4" size={32} />
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: review.stars }).map((_, i) => (
                        <Star key={i} className="text-accent fill-accent" size={16} />
                      ))}
                    </div>
                    <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">
                      "{review.text}"
                    </p>
                    <div>
                      <p className="font-display text-sm font-semibold text-foreground">
                        {review.name}
                      </p>
                      {review.location && (
                        <p className="font-body text-xs text-muted-foreground">
                          {review.location}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {reviews.length > 3 && (
                <div className="text-center mt-10">
                  <a
                    href="/services"
                    className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-widest text-foreground font-medium hover:text-accent transition-colors"
                  >
                    See All Reviews
                    <ArrowRight size={16} />
                  </a>
                </div>
              )}
            </>
          ) : (
            <div className="text-center">
              <p className="font-body text-muted-foreground mb-6">No reviews yet — be the first!</p>
              <a
                href="/services"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded"
              >
                Leave a Review
                <ArrowRight size={16} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section ref={ctaRef} className="py-32 px-6 bg-foreground">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-background mb-6">
            Ready to Work Together?
          </h2>
          <p className="font-body text-background/70 text-lg mb-10 max-w-lg mx-auto">
            Whether you've got a couple of paddocks or a small farm, get in touch for a friendly chat and a free quote.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 font-body text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity rounded"
          >
            Contact Us
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Index;

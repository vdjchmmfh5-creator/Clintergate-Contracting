import { useState } from "react";
import { Wheat, CircleDot, Scissors, Rows3, FlaskConical, Star, Quote } from "lucide-react";
import { useScrollFade } from "@/hooks/use-scroll-fade";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const services = [
  {
    icon: Scissors,
    title: "Flail Mowing",
    description:
      "Paddock topping and pasture management with our compact flail mower. Ideal for keeping horse paddocks tidy, clearing rough grass, and encouraging healthy regrowth.",
  },
  {
    icon: Wheat,
    title: "Hay Making",
    description:
      "Mowing, teddering, and rowing your hay to perfection. We handle all the preparation work to get your hay ready. All you'll need to do is source a hay baler for the final stage.",
  },
  {
    icon: CircleDot,
    title: "Rolling",
    description:
      "Paddock and field rolling to create a level, firm surface. Pushes stones below the surface and encourages a thick, even sward for safe grazing.",
  },
  {
    icon: Rows3,
    title: "Chain Harrowing",
    description:
      "Break up droppings, remove thatch, and aerate the soil with chain harrows — essential spring and autumn paddock care for healthy grassland.",
  },
  {
    icon: FlaskConical,
    title: "Seed & Fertiliser Spreading",
    description:
      "Seed and fertiliser application to boost grass growth, overseed bare patches, and improve pasture quality for better grazing.",
  },
];

const Services = () => {
  const headerRef = useScrollFade();
  const gridRef = useScrollFade();
  const reviewsRef = useScrollFade();
  const { data: reviews = [] } = trpc.reviews.listApproved.useQuery();
  const submitReview = trpc.reviews.submit.useMutation({
    onSuccess: () => {
      toast.success("Thanks for your review! It will appear once verified.");
      setName(""); setLocation(""); setText(""); setStars(5); setShowForm(false); setSubmitting(false);
    },
    onError: () => { toast.error("Something went wrong. Please try again."); setSubmitting(false); },
  });

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(5);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      toast.error("Please fill in your name and review.");
      return;
    }
    setSubmitting(true);
    submitReview.mutate({ name: name.trim(), location: location.trim() || undefined, text: text.trim(), stars });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section ref={headerRef} className="py-24 px-6 bg-secondary">
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            What We Do
          </h1>
          <p className="font-body text-muted-foreground text-lg leading-relaxed">
            Specialist smallholding and paddock contracting with our Kubota BX2350 compact
            tractor — gentle on your land but gets the job done right. Covering Norfolk and Suffolk.
          </p>
        </div>
      </section>

      {/* Services */}
      <section ref={gridRef} className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-card p-8 rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 mb-6 bg-accent/10 rounded-full flex items-center justify-center">
                  <service.icon className="text-accent" size={28} />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 bg-background">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
            Service Rates
          </h2>
          
          {/* Individual Services Pricing */}
          <div className="bg-card rounded-lg border border-border overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-accent/10 border-b border-border">
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">Service</th>
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">Rate</th>
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">What's Included</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Chain Harrowing</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£36 per acre</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Scarification, thatch removal, dung spreading and aeration</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Rolling</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£42 per acre</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Consolidation of poached or frost-lifted ground</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Flail Mowing / Topping</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£52 per acre</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Paddock topping, rank grass, ragwort and weed control</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Fertiliser Spreading</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£28 per acre</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Broadcast spreading of granular fertiliser</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Overseeding</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£38 per acre</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Broadcast grass seed spread evenly across the paddock</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Hay Making</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£55 per acre</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Cutting, tedding, and rowing. Baling arranged separately</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Minimum Charge & Travel */}
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-accent/10 border-b border-border">
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">Item</th>
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">Charge</th>
                    <th className="text-left px-6 py-4 font-display font-semibold text-foreground">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Minimum Job Charge</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£60 per visit</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Applies to every booking. Where per-acre total exceeds £60, only the per-acre total is charged</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Travel — First 5 Miles</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">Free</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">No charge for sites within 5 miles of our base</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Travel — Beyond 5 Miles</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">£1.50/mile each way</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Charged per mile beyond the free 5-mile zone, each way</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-body font-semibold text-foreground">Materials</td>
                    <td className="px-6 py-4 font-body text-accent font-semibold">Cost + 4%</td>
                    <td className="px-6 py-4 font-body text-muted-foreground text-sm">Fertiliser, grass seed, and other materials at cost plus 4% handling</td>
                  </tr>

                </tbody>
              </table>
            </div>
          </div>

          {/* Reviews Section - Moved here for better visibility */}
          <div className="mt-16 pt-16 border-t border-border">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-16 gap-4">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                Customer Reviews
              </h2>
              <Button
                onClick={() => setShowForm(!showForm)}
                className="bg-accent text-accent-foreground hover:opacity-90 font-body text-sm uppercase tracking-widest"
              >
                {showForm ? "Cancel" : "Leave a Review"}
              </Button>
            </div>

            {/* Review Form */}
            {showForm && (
              <form onSubmit={handleSubmit} className="bg-card p-8 rounded-lg border border-border mb-12 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-body">Name *</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location" className="font-body">Location</Label>
                    <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. North Yorkshire" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-body">Rating</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setStars(n)} className="focus:outline-none">
                        <Star
                          size={24}
                          className={n <= stars ? "text-accent fill-accent" : "text-muted-foreground"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="review" className="font-body">Your Review *</Label>
                  <Textarea id="review" value={text} onChange={(e) => setText(e.target.value)} placeholder="Tell us about your experience..." rows={4} />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-accent text-accent-foreground hover:opacity-90 font-body text-sm uppercase tracking-widest"
                >
                  {submitting ? "Submitting..." : "Submit Review"}
                </Button>
              </form>
            )}

            {/* All Reviews */}
            {reviews.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-card p-8 rounded-lg border border-border relative">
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
                      <p className="font-display text-sm font-semibold text-foreground">{review.name}</p>
                      {review.location && (
                        <p className="font-body text-xs text-muted-foreground">{review.location}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-body text-muted-foreground text-center">
                No reviews yet — be the first to share your experience!
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

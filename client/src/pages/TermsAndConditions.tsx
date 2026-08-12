import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";

const TermsAndConditions = () => {
  const { data: tac, isLoading } = trpc.termsAndConditions.get.useQuery();

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto max-w-3xl px-6">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-8">
          Terms & Conditions
        </h1>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="animate-spin text-accent" size={32} />
          </div>
        ) : tac?.content ? (
          <div className="prose prose-invert max-w-none">
            <div className="font-body text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {tac.content}
            </div>
          </div>
        ) : (
          <div className="bg-card p-8 rounded-lg border border-border">
            <p className="font-body text-muted-foreground">
              Terms & Conditions are not yet available. Please check back soon.
            </p>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-border">
          <p className="font-body text-sm text-muted-foreground">
            Last updated: {tac?.updatedAt ? new Date(tac.updatedAt).toLocaleDateString() : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;

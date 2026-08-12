import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, Check } from "lucide-react";

const AdminTermsAndConditions = () => {
  const { data: tac, isLoading } = trpc.termsAndConditions.get.useQuery();
  const updateMutation = trpc.termsAndConditions.update.useMutation({
    onSuccess: () => {
      toast.success("Terms & Conditions updated successfully!");
    },
    onError: (error) => {
      toast.error(`Failed to update: ${error.message}`);
    },
  });

  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (tac?.content) {
      setContent(tac.content);
    }
  }, [tac]);

  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Terms & Conditions content cannot be empty");
      return;
    }

    setIsSaving(true);
    try {
      await updateMutation.mutateAsync({ content });
      setIsSaving(false);
    } catch (error) {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
          Terms & Conditions
        </h2>
        <p className="font-body text-sm text-muted-foreground">
          Edit and manage your Terms & Conditions content. This will be displayed on the public T&C page.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-accent" size={32} />
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="font-body text-sm font-medium text-foreground mb-2 block">
              Content
            </label>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your Terms & Conditions here..."
              rows={12}
              className="font-body text-sm"
            />
            <p className="font-body text-xs text-muted-foreground mt-2">
              You can use line breaks for formatting. Last updated: {tac?.updatedAt ? new Date(tac.updatedAt).toLocaleDateString() : 'Never'}
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleSave}
              disabled={isSaving || !content.trim()}
              className="bg-accent text-accent-foreground hover:opacity-90 font-body text-sm uppercase tracking-widest"
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTermsAndConditions;

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Pencil, Trash2, Check, X, Plus, PackageCheck, PackageX, Star } from "lucide-react";
import AdminTermsAndConditions from "./AdminTermsAndConditions";

export default function Admin() {
  const { user, isAuthenticated, loading } = useAuth();
  const utils = trpc.useUtils();

  // ── Listings state ────────────────────────────────────────────────────────
  const { data: listings = [], isLoading: listingsLoading } = trpc.listings.list.useQuery();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ title: "", description: "", priceLabel: "", imageUrl: "" });
  const [editForm, setEditForm] = useState({ title: "", description: "", priceLabel: "", imageUrl: "" });

  const createListing = trpc.listings.create.useMutation({
    onSuccess: () => {
      utils.listings.list.invalidate();
      setShowAddForm(false);
      setForm({ title: "", description: "", priceLabel: "", imageUrl: "" });
      toast.success("Listing added!");
    },
    onError: () => toast.error("Failed to add listing"),
  });

  const updateListing = trpc.listings.update.useMutation({
    onSuccess: () => {
      utils.listings.list.invalidate();
      setEditingId(null);
      toast.success("Listing updated!");
    },
    onError: () => toast.error("Failed to update listing"),
  });

  const deleteListing = trpc.listings.delete.useMutation({
    onSuccess: () => { utils.listings.list.invalidate(); toast.success("Listing deleted"); },
    onError: () => toast.error("Failed to delete listing"),
  });

  // ── Reviews state ─────────────────────────────────────────────────────────
  const { data: allReviews = [], isLoading: reviewsLoading } = trpc.reviews.listAll.useQuery();

  const approveReview = trpc.reviews.approve.useMutation({
    onSuccess: () => {
      utils.reviews.listAll.invalidate();
      utils.reviews.listApproved.invalidate();
      toast.success("Review verified!");
    },
    onError: () => toast.error("Failed to approve review"),
  });

  const rejectReview = trpc.reviews.reject.useMutation({
    onSuccess: () => {
      utils.reviews.listAll.invalidate();
      utils.reviews.listApproved.invalidate();
      toast.success("Review unverified");
    },
    onError: () => toast.error("Failed to unapprove review"),
  });

  const deleteReview = trpc.reviews.delete.useMutation({
    onSuccess: () => {
      utils.reviews.listAll.invalidate();
      utils.reviews.listApproved.invalidate();
      toast.success("Review deleted");
    },
    onError: () => toast.error("Failed to delete review"),
  });

  if (loading) return null;
  if (!isAuthenticated || user?.role !== "admin") return null;

  const pendingReviews = allReviews.filter(r => !r.approved);
  const verifiedReviews = allReviews.filter(r => r.approved);

  return (
    <div className="min-h-screen pt-20 bg-secondary/30">
      <div className="container mx-auto max-w-5xl px-4 py-12">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground mt-1 font-body">Manage listings and customer reviews</p>
        </div>

        <Tabs defaultValue="listings">
          <TabsList className="mb-6">
            <TabsTrigger value="listings">For Sale Listings</TabsTrigger>
            <TabsTrigger value="reviews">
              Reviews
              {pendingReviews.length > 0 && (
                <span className="ml-2 bg-destructive text-destructive-foreground text-xs rounded-full px-1.5 py-0.5">
                  {pendingReviews.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="termsAndConditions">Terms & Conditions</TabsTrigger>
          </TabsList>

          {/* ── Listings Tab ── */}
          <TabsContent value="listings">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-xl font-semibold">Products</h2>
              <Button onClick={() => setShowAddForm(v => !v)} size="sm">
                <Plus size={16} className="mr-1" /> Add Listing
              </Button>
            </div>

            {showAddForm && (
              <div className="bg-card border border-border rounded-lg p-6 mb-6">
                <h3 className="font-display font-semibold mb-4">New Listing</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Title *" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
                  <Input placeholder="Price (e.g. £7.25 per bale)" value={form.priceLabel} onChange={e => setForm(f => ({ ...f, priceLabel: e.target.value }))} />
                  <Textarea placeholder="Description" className="md:col-span-2" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                  <Input placeholder="Image URL (optional)" className="md:col-span-2" value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} />
                </div>
                <div className="flex gap-2 mt-4">
                  <Button onClick={() => createListing.mutate({ ...form, inStock: true })} disabled={!form.title || createListing.isPending}>
                    {createListing.isPending ? "Adding..." : "Add Listing"}
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
                </div>
              </div>
            )}

            {listingsLoading ? (
              <p className="text-muted-foreground font-body">Loading listings...</p>
            ) : listings.length === 0 ? (
              <p className="text-muted-foreground font-body">No listings yet. Add one above.</p>
            ) : (
              <div className="space-y-3">
                {listings.map((listing: any) => (
                  <div key={listing.id} className="bg-card border border-border rounded-lg p-4">
                    {editingId === listing.id ? (
                      <div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          <Input value={editForm.title} onChange={e => setEditForm(f => ({ ...f, title: e.target.value }))} placeholder="Title" />
                          <Input value={editForm.priceLabel} onChange={e => setEditForm(f => ({ ...f, priceLabel: e.target.value }))} placeholder="Price label" />
                          <Textarea value={editForm.description} onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))} placeholder="Description" className="md:col-span-2" />
                          <Input value={editForm.imageUrl} onChange={e => setEditForm(f => ({ ...f, imageUrl: e.target.value }))} placeholder="Image URL" className="md:col-span-2" />
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => updateListing.mutate({ id: listing.id, ...editForm })} disabled={updateListing.isPending}>Save</Button>
                          <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display font-semibold text-foreground">{listing.title}</span>
                            <Badge variant={listing.inStock ? "default" : "destructive"}>
                              {listing.inStock ? "In Stock" : "Out of Stock"}
                            </Badge>
                          </div>
                          {listing.description && <p className="text-sm text-muted-foreground mt-1 font-body">{listing.description}</p>}
                          {listing.priceLabel && <p className="text-sm font-semibold mt-1">{listing.priceLabel}</p>}
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <Button
                            size="sm"
                            variant="outline"
                            title={listing.inStock ? "Mark out of stock" : "Mark in stock"}
                            onClick={() => updateListing.mutate({ id: listing.id, inStock: !listing.inStock })}
                          >
                            {listing.inStock ? <PackageX size={15} /> : <PackageCheck size={15} />}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(listing.id);
                              setEditForm({ title: listing.title, description: listing.description ?? "", priceLabel: listing.priceLabel ?? "", imageUrl: listing.imageUrl ?? "" });
                            }}
                          >
                            <Pencil size={15} />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive hover:text-destructive"
                            onClick={() => { if (confirm("Delete this listing?")) deleteListing.mutate({ id: listing.id }); }}
                          >
                            <Trash2 size={15} />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* ── Reviews Tab ── */}
          <TabsContent value="reviews">
            <div className="mb-8">
              <h2 className="font-display text-xl font-semibold mb-4">
                Pending Verification
                {pendingReviews.length > 0 && <span className="ml-2 text-sm text-muted-foreground">({pendingReviews.length})</span>}
              </h2>
              {reviewsLoading ? (
                <p className="text-muted-foreground font-body">Loading reviews...</p>
              ) : pendingReviews.length === 0 ? (
                <p className="text-muted-foreground font-body">No reviews awaiting approval.</p>
              ) : (
                <div className="space-y-3">
                  {pendingReviews.map((review: any) => (
                    <div key={review.id} className="bg-card border border-amber-200 rounded-lg p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="font-semibold font-display">{review.name}</span>
                            {review.location && <span className="text-xs text-muted-foreground">{review.location}</span>}
                            <span className="flex items-center gap-0.5 text-amber-500 text-sm">
                              {Array.from({ length: review.stars }).map((_: unknown, i: number) => <Star key={i} size={12} fill="currentColor" />)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground font-body">{review.text}</p>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => approveReview.mutate({ id: review.id })}>
                            <Check size={14} className="mr-1" /> Verify
                          </Button>
                          <Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => { if (confirm("Delete this review?")) deleteReview.mutate({ id: review.id }); }}>
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold mb-4">
                Verified Reviews
                {verifiedReviews.length > 0 && <span className="ml-2 text-sm text-muted-foreground">({verifiedReviews.length})</span>}
              </h2>
              {verifiedReviews.length === 0 ? (
                <p className="text-muted-foreground font-body">No verified reviews yet.</p>
              ) : (
                <div className="space-y-3">
                  {verifiedReviews.map((review: any) => (
                    <div key={review.id} className="bg-card border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="font-semibold font-display">{review.name}</span>
                            {review.location && <span className="text-xs text-muted-foreground">{review.location}</span>}
                            <span className="flex items-center gap-0.5 text-amber-500 text-sm">
                              {Array.from({ length: review.stars }).map((_: unknown, i: number) => <Star key={i} size={12} fill="currentColor" />)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground font-body">{review.text}</p>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          <Button size="sm" variant="outline" onClick={() => rejectReview.mutate({ id: review.id })}>
                            <X size={14} className="mr-1" /> Unverify
                          </Button>
                          <Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => { if (confirm("Delete this review?")) deleteReview.mutate({ id: review.id }); }}>
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* ── Terms & Conditions Tab ── */}
          <TabsContent value="termsAndConditions">
            <AdminTermsAndConditions />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import { Settings } from "lucide-react";

export default function AdminBanner() {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading || !isAuthenticated || user?.role !== "admin") return null;

  return (
    <div className="w-full bg-[#4a7c3f] text-white text-sm py-2.5 px-6 flex items-center justify-between shadow-sm">
      <span className="font-semibold text-sm tracking-wide">⚙ Admin Mode</span>
      <Link href="/admin" className="flex items-center gap-2 bg-white text-[#4a7c3f] font-semibold text-sm px-4 py-1.5 rounded-full hover:bg-green-50 transition-colors shadow-sm">
        <Settings size={15} />
        Manage Site
      </Link>
    </div>
  );
}

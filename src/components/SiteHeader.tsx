import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { auth, notifyAuthChange, useAuthUser } from "@/lib/auth";

export function SiteHeader() {
  const navigate = useNavigate();
  const { user, ready } = useAuthUser();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await auth.logout();
      notifyAuthChange();
      navigate({ to: "/" });
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card shadow-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center shrink-0"
          aria-label="10 Minute School Home"
        >
          <Logo height={26} className="shrink-0 sm:h-7" />
        </Link>

        {ready && user ? (
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-text-1 transition hover:border-brand-red hover:text-brand-red disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" aria-hidden />
            {loggingOut ? "লগআউট..." : "Logout"}
          </button>
        ) : null}
      </div>
    </header>
  );
}

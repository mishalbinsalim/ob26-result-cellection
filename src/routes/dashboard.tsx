import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { UserInfo } from "@tenminuteschool/auth-react";
import { SiteHeader } from "@/components/SiteHeader";
import { auth, notifyAuthChange } from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Dashboard | 10 Minute School" },
      {
        name: "description",
        content: "Your 10 Minute School account dashboard.",
      },
      { property: "og:title", content: "Dashboard | 10 Minute School" },
      {
        property: "og:description",
        content: "Your 10 Minute School account dashboard.",
      },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [ready, setReady] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (!auth.isLoggedIn()) {
      navigate({ to: "/login" });
      return;
    }
    setUser(auth.getUser());
    setReady(true);
  }, [navigate]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await auth.logout();
      notifyAuthChange();
      navigate({ to: "/login" });
    } finally {
      setLoggingOut(false);
    }
  }

  if (!ready || !user) {
    return (
      <main className="min-h-screen bg-background">
        <SiteHeader />
        <section className="mx-auto max-w-md px-6 py-20 text-center">
          <p className="bn text-[0.9375rem] text-text-2">লোড হচ্ছে...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-lg px-6 py-16">
        <h1 className="bn text-2xl font-bold sm:text-3xl">ড্যাশবোর্ড</h1>
        <p className="bn mt-2 text-[0.9375rem] text-text-2">
          তুমি সফলভাবে লগইন করেছো।
        </p>

        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
          {user.picture ? (
            <img
              src={user.picture}
              alt=""
              className="h-14 w-14 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-soft text-lg font-semibold text-amber">
              {(user.name ?? user.email ?? "?").slice(0, 1).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 text-left">
            <p className="truncate text-lg font-semibold">{user.name ?? "Student"}</p>
            {user.email ? (
              <p className="mt-1 truncate text-sm text-text-2">{user.email}</p>
            ) : null}
            <p className="mt-1 truncate text-xs text-text-3">ID: {user.sub}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/form"
            className="bn inline-flex items-center rounded-full bg-green-cta px-7 py-3.5 text-base font-semibold text-primary-foreground transition hover:bg-primary-deep"
          >
            সার্টিফিকেট ফর্ম
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="bn inline-flex items-center rounded-full border border-border bg-card px-7 py-3.5 text-base font-semibold text-foreground transition hover:bg-cream disabled:opacity-60"
          >
            {loggingOut ? "লগআউট হচ্ছে..." : "লগআউট"}
          </button>
        </div>
      </section>
    </main>
  );
}

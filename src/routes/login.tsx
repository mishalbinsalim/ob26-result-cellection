import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { LoginButton } from "@tenminuteschool/auth-react";
import type { AuthResponse } from "@tenminuteschool/auth-react";
import { Toaster, toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { auth, CLIENT_ID, isAuthConfigured, notifyAuthChange } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Login | 10 Minute School" },
      {
        name: "description",
        content: "Sign in with your 10 Minute School account.",
      },
      { property: "og:title", content: "Login | 10 Minute School" },
      {
        property: "og:description",
        content: "Sign in with your 10 Minute School account.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isLoggedIn()) {
      navigate({ to: "/dashboard" });
    }
  }, [navigate]);

  async function handleSuccess(response: AuthResponse) {
    await auth.handleLoginSuccess(response);
    notifyAuthChange();
    navigate({ to: "/dashboard" });
  }

  return (
    <main className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />
      <SiteHeader />
      <section className="mx-auto flex max-w-md flex-col items-center px-6 py-20 text-center">
        <h1 className="bn text-2xl font-bold sm:text-3xl">লগইন করো</h1>
        <p className="bn mt-3 text-[0.9375rem] text-text-2">
          10 Minute School অ্যাকাউন্ট দিয়ে সাইন ইন করে সার্টিফিকেট ফর্ম পূরণ করো।
        </p>
        <div className="mt-8">
          {isAuthConfigured() ? (
            <LoginButton
              clientId={CLIENT_ID}
              text="Login with 10 Minute School"
              onSuccess={handleSuccess}
              onError={(err) =>
                toast.error(err instanceof Error ? err.message : "লগইন সম্পন্ন হয়নি।")
              }
            />
          ) : (
            <p className="bn text-sm text-brand-red">
              Auth is not configured. Set NEXT_PUBLIC_TENMS_CLIENT_ID in .env.local.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

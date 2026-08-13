import { useState } from "react";
import { toast } from "sonner";
import type { Session } from "@tenminuteschool/auth-react";
import { Logo } from "@/components/Logo";
import { auth, isAuthConfigured, notifyAuthChange } from "@/lib/auth";

const CTA_CLASS =
  "bn inline-flex items-center gap-3 rounded-full bg-brand-red px-7 py-4 text-base font-semibold text-primary-foreground transition hover:bg-brand-red-deep cursor-pointer disabled:opacity-60";

type Props = {
  className?: string;
  label?: string;
  onSuccess?: (session: Session) => void;
};

/** Branded red CTA that runs the 10MS popup login under the hood. */
export function TenmsLoginButton({
  className = "",
  label = "Login with 10 Minute School",
  onSuccess,
}: Props) {
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    if (busy) return;
    if (!isAuthConfigured()) {
      toast.error("Auth is not configured. Set NEXT_PUBLIC_TENMS_CLIENT_ID.");
      return;
    }
    setBusy(true);
    try {
      const response = await auth.loginWithPopup();
      const session = await auth.handleLoginSuccess(response);
      notifyAuthChange();
      onSuccess?.(session);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "লগইন সম্পন্ন হয়নি।");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className={`${CTA_CLASS} ${className}`}
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-background">
        <Logo variant="icon-color" height={18} />
      </span>
      {busy ? "লগইন হচ্ছে..." : label}
    </button>
  );
}

export function CtaButton({
  className = "",
  label,
  onClick,
  disabled = false,
}: {
  className?: string;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${CTA_CLASS} ${className}`}
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-background">
        <Logo variant="icon-color" height={18} />
      </span>
      {label}
    </button>
  );
}

import { useEffect, useState } from "react";
import { TenMSAuth } from "@tenminuteschool/auth-react";
import type { UserInfo } from "@tenminuteschool/auth-react";

export const CLIENT_ID = (import.meta.env.NEXT_PUBLIC_TENMS_CLIENT_ID ||
  import.meta.env.VITE_TENMS_CLIENT_ID ||
  "") as string;

export const auth = new TenMSAuth({
  clientId: CLIENT_ID || "missing-client-id",
  storage: "localStorage",
});

const AUTH_CHANGE_EVENT = "tenms-auth-change";

export function isAuthConfigured() {
  return Boolean(CLIENT_ID);
}

export function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

/** Client-side session hook for UI that needs the current 10MS user. */
export function useAuthUser() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setUser(auth.getUser());
    sync();
    setReady(true);
    window.addEventListener(AUTH_CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { user, ready };
}

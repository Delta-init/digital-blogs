"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"checking" | "ok">("checking");

  useEffect(() => {
    let active = true;
    fetch("/api/auth/verify")
      .then((r) => {
        if (!active) return;
        if (r.ok) setStatus("ok");
        else router.replace("/admin/login");
      })
      .catch(() => active && router.replace("/admin/login"));
    return () => {
      active = false;
    };
  }, [router]);

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center text-[var(--color-ink-faint)]">
        <Loader2 className="animate-spin" size={24} />
      </div>
    );
  }

  return <>{children}</>;
}

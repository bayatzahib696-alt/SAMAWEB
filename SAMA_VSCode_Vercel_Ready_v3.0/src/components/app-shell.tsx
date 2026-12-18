import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth, type AppRole } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import type { ReactNode } from "react";
import { LanguageSwitcher, SamaLogo, useLanguage } from "@/lib/language";

interface AppShellProps {
  children: ReactNode;
  requiredRole?: AppRole;
  nav?: { to: string; label: string }[];
  title: string;
}

function translateNavLabel(label: string, t: ReturnType<typeof useLanguage>["t"]) {
  const key = label.toLowerCase().trim();
  const map: Record<string, Parameters<typeof t>[0]> = {
    dashboard: "dashboard",
    appointments: "appointments",
    doctors: "doctors",
    patients: "patients",
    profile: "profile",
    reviews: "reviews",
    posts: "posts",
    "care coordination": "careCoordination",
    payments: "payments",
    users: "users",
  };

  return map[key] ? t(map[key]) : label;
}

export function AppShell({ children, requiredRole, nav = [], title }: AppShellProps) {
  const { user, role, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    if (!loading && !user && requiredRole) {
      void navigate({ to: `/auth/${requiredRole}` });
    }
  }, [loading, user, requiredRole, navigate]);

  const handleSignOut = async () => {
    await signOut();
    await navigate({ to: "/" });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0C0D21] px-4 text-[#E5E2F0]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#037E76] border-t-transparent" />
          <p className="mt-4 text-sm text-[#E5E2F0]/65">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (requiredRole) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#0C0D21] px-4 text-[#E5E2F0]">
          <div className="text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#037E76] border-t-transparent" />
            <p className="mt-4 text-sm text-[#E5E2F0]/65">{t("loading")}</p>
          </div>
        </div>
      );
    }
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E5E2F0] px-4 text-[#0C0D21]">
        <div className="max-w-md rounded-3xl border border-[#0C0D21]/10 bg-[#E5E2F0] p-8 text-center shadow-lg">
          <SamaLogo />
          <h1 className="mt-5 text-xl font-black">{t("pleaseLogin")}</h1>
          <p className="mt-2 text-sm text-[#0C0D21]/62">{t("noSession")}</p>
          <Button
            className="mt-5 bg-[#037E76] text-[#E5E2F0] hover:bg-[#037E76]/90"
            onClick={() => (window.location.href = "/")}
          >
            {t("goHome")}
          </Button>
        </div>
      </div>
    );
  }

  if (requiredRole && role !== requiredRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E5E2F0] px-4 text-[#0C0D21]">
        <div className="max-w-md rounded-3xl border border-[#0C0D21]/10 bg-[#E5E2F0] p-8 text-center shadow-lg">
          <h1 className="text-xl font-black">{t("wrongAccount")}</h1>
          <p className="mt-2 text-sm text-[#0C0D21]/62">{t("wrongAccountText")}</p>
          <Button
            onClick={handleSignOut}
            className="mt-5 bg-[#037E76] text-[#E5E2F0] hover:bg-[#037E76]/90"
          >
            {t("signOut")}
          </Button>
        </div>
      </div>
    );
  }

  const translatedTitle = translateNavLabel(title, t);

  return (
    <div className="min-h-screen bg-[#E5E2F0] text-[#0C0D21]">
      <header className="sticky top-0 z-40 border-b border-[#E5E2F0]/10 bg-[#0C0D21]/96 text-[#E5E2F0] shadow-sm backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="SAMA home">
            <SamaLogo small />
          </Link>

          <nav className="hidden gap-1 md:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-xl px-3 py-2 text-sm font-bold text-[#E5E2F0]/70 transition hover:bg-[#037E76]/18 hover:text-[#E5E2F0]"
                activeProps={{ className: "bg-[#037E76] text-[#E5E2F0]" }}
              >
                {translateNavLabel(n.label, t)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:block" />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSignOut}
              className="text-[#E5E2F0] hover:bg-[#037E76]/20 hover:text-[#E5E2F0]"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">{t("signOut")}</span>
            </Button>
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto border-t border-[#E5E2F0]/10 px-4 py-2 md:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold text-[#E5E2F0]/70 hover:bg-[#037E76]/18"
              activeProps={{ className: "bg-[#037E76] text-[#E5E2F0]" }}
            >
              {translateNavLabel(n.label, t)}
            </Link>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {title && (
          <h1 className="mb-6 text-3xl font-black tracking-tight text-[#0C0D21]">
            {translatedTitle}
          </h1>
        )}
        {children}
      </main>
    </div>
  );
}

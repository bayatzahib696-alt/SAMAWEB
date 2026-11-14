import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";

import { Toaster } from "sonner";
import { GlobalLanguageButton, LanguageProvider, SamaLogo } from "@/lib/language";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0C0D21] px-4 text-[#E5E2F0]">
      <div className="max-w-md text-center">
        <div className="flex justify-center">
          <SamaLogo />
        </div>
        <h1 className="mt-6 text-7xl font-black text-[#037E76]">404</h1>
        <h2 className="mt-4 text-xl font-black">Page not found</h2>
        <p className="mt-2 text-sm text-[#E5E2F0]/65">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-[#037E76] px-4 py-2.5 text-sm font-extrabold text-[#E5E2F0] transition hover:brightness-110"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0C0D21] px-4 text-[#E5E2F0]">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-black">This page didn't load</h1>
        <p className="mt-2 text-sm text-[#E5E2F0]/65">
          Something went wrong. Try again or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-xl bg-[#037E76] px-4 py-2.5 text-sm font-extrabold text-[#E5E2F0]"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-xl border border-[#E5E2F0]/18 px-4 py-2.5 text-sm font-extrabold"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <Outlet />
        <Toaster richColors position="top-center" />
        <GlobalLanguageButton />
      </QueryClientProvider>
    </LanguageProvider>
  );
}

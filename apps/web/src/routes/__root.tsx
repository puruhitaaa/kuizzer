import { Button, buttonVariants } from "@kuizzer/ui/components/button";
import { Toaster } from "@kuizzer/ui/components/sonner";
import {
  type ErrorComponentProps,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { AlertCircle, FileQuestion, Home, RefreshCw, RotateCcw } from "lucide-react";

import appCss from "../index.css?url";

export interface RouterAppContext {}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Kuizzer – AI Video Quiz Creator",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  errorComponent: RootErrorComponent,
  notFoundComponent: RootNotFoundComponent,
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:shadow-md focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>
        <Outlet />
        <Toaster richColors position="top-right" />
        <Scripts />
      </body>
    </html>
  );
}

function RootErrorComponent({ error, reset }: ErrorComponentProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center bg-background text-foreground">
      <div className="mx-auto max-w-md space-y-6 rounded-2xl border border-destructive/20 bg-destructive/5 p-8 backdrop-blur-sm">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertCircle className="size-7" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight">Studio encountered an unexpected error</h1>
          <p className="text-sm text-muted-foreground">
            {error instanceof Error ? error.message : "An unexpected issue occurred while rendering the studio layout."}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => {
              reset();
              window.location.reload();
            }}
            className="gap-2"
          >
            <RefreshCw className="size-4" />
            <span>Reload Studio</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              try {
                localStorage.removeItem("kuizzer_draft");
              } catch {}
              window.location.href = "/";
            }}
            className="gap-2"
          >
            <RotateCcw className="size-4" />
            <span>Reset Draft</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

function RootNotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center bg-background text-foreground">
      <div className="mx-auto max-w-md space-y-6 rounded-2xl border border-border/50 bg-card/40 p-8 backdrop-blur-sm">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <FileQuestion className="size-7" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight">Page not found</h1>
          <p className="text-sm text-muted-foreground">
            The studio page or template you are looking for doesn&apos;t exist or has moved.
          </p>
        </div>
        <div className="pt-2">
          <Link to="/" className={buttonVariants({ size: "sm", className: "gap-2" })}>
            <Home className="size-4" />
            <span>Back to Studio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

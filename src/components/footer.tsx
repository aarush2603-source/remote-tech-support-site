import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-medium text-foreground">RemoteFix IT, LLC</p>
          <p>123 Market Street, Suite 500, San Francisco, CA 94103</p>
          <p>Support: (555) 555‑0134 · support@remotefixit.com</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/privacy" className="hover:text-foreground">
            Privacy Policy
          </Link>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <Link href="/terms" className="hover:text-foreground">
            Terms of Service
          </Link>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <p className="whitespace-nowrap">
            © {new Date().getFullYear()} RemoteFix IT. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}


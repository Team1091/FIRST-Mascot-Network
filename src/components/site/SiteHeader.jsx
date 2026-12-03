import { Link, useNavigate } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { to: "/", label: "Information" },
  { to: "/gallery", label: "Gallery" },
  { to: "/threads", label: "Threads" },
];

export default function SiteHeader() {
  const { isAuthenticated, isLoadingAuth, user, navigateToLogin, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary font-mono text-[11px] font-bold tracking-tighter text-primary-foreground">
            FMN
          </span>
          <span className="font-heading text-[12px] font-extrabold uppercase leading-tight tracking-[0.14em] text-foreground sm:text-[13px]">
            FIRST Mascot
            <span className="block text-[9px] font-semibold tracking-[0.28em] text-muted-foreground">
              Network
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-2 md:border-l md:border-border md:pl-3">
          {isLoadingAuth ? (
            <span className="h-8 w-16 animate-pulse rounded-md bg-muted" />
          ) : isAuthenticated ? (
            <>
              <span className="hidden max-w-[120px] truncate text-xs font-medium text-muted-foreground lg:block">
                {user?.full_name || user?.email}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="font-heading text-[11px] font-bold uppercase tracking-[0.1em]"
                onClick={async () => {
                  await logout();
                  navigate({ to: "/" });
                }}
              >
                Sign out
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              className="font-heading text-[11px] font-bold uppercase tracking-[0.1em]"
              onClick={() => navigateToLogin()}
            >
              Sign in
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9 md:hidden" aria-label="Open menu">
                <Menu className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              {navItems.map((item) => (
                <DropdownMenuItem key={item.to} asChild>
                  <Link
                    to={item.to}
                    className="font-heading text-xs font-bold uppercase tracking-[0.1em]"
                  >
                    {item.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

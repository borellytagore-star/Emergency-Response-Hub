import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Stethoscope, HeartPulse, Activity, Map, History, Settings, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  return (
    <div className="flex min-h-[100dvh] w-full flex-col md:flex-row bg-background">
      {/* Sidebar for Desktop / Bottom Nav for Mobile */}
      <nav className="fixed bottom-0 z-50 w-full border-t border-border bg-card pb-safe md:relative md:w-64 md:flex-col md:border-r md:border-t-0 md:pb-0 shrink-0">
        <div className="flex h-16 items-center px-6 md:h-20 hidden md:flex">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold tracking-tight text-primary text-xl">
            <ShieldAlert className="h-6 w-6" strokeWidth={2.5} />
            RescueAI
          </Link>
        </div>
        <div className="flex h-full w-full justify-between px-2 py-2 md:flex-col md:justify-start md:p-4 md:gap-2 overflow-x-auto md:overflow-visible">
          <NavItem href="/dashboard" icon={<HeartPulse />} label="Dashboard" active={location === "/dashboard"} />
          <NavItem href="/analyze" icon={<Activity />} label="Analysis" active={location === "/analyze"} />
          <NavItem href="/first-aid" icon={<Stethoscope />} label="First Aid" active={location === "/first-aid"} />
          <NavItem href="/nearby" icon={<Map />} label="Nearby Help" active={location === "/nearby"} />
          <NavItem href="/history" icon={<History />} label="History" active={location === "/history"} />
          <div className="md:mt-auto">
            <NavItem href="/settings" icon={<Settings />} label="Settings" active={location === "/settings"} />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        {/* Mobile Header */}
        <header className="flex h-14 items-center border-b border-border bg-card px-4 md:hidden sticky top-0 z-40">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-primary text-lg">
            <ShieldAlert className="h-5 w-5" strokeWidth={2.5} />
            RescueAI
          </Link>
        </header>
        <div className="mx-auto max-w-5xl p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

function NavItem({ href, icon, label, active }: { href: string; icon: ReactNode; label: string; active: boolean }) {
  return (
    <Link href={href}>
      <div className={`flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 rounded-lg px-3 py-2 md:px-4 md:py-3 transition-colors cursor-pointer select-none min-w-[4.5rem] ${active ? "bg-primary text-primary-foreground font-medium" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>
        <div className={`[&>svg]:h-5 [&>svg]:w-5 md:[&>svg]:h-5 md:[&>svg]:w-5`}>{icon}</div>
        <span className="text-[10px] md:text-sm">{label}</span>
      </div>
    </Link>
  );
}

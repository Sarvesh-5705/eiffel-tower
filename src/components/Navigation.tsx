import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navigation() {
  const navLinks = [
    { name: "Home", href: "#home", active: true },
    { name: "History", href: "#history" },
    { name: "Architecture", href: "#architecture" },
    { name: "Experience", href: "#experience" },
  ];

  return (
    <nav className="relative z-50 flex flex-row items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-1">
        <span className="text-3xl tracking-tight text-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Eiffel Tower
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className={cn(
              "text-sm transition-colors",
              link.active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {link.name}
          </a>
        ))}
      </div>

      <Button 
        className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-transform bg-transparent border-none"
      >
        Begin Journey
      </Button>
    </nav>
  );
}

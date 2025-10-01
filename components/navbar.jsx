"use client";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

export default function Navbar() {
  const navLinks = [
    { href: "#how", label: "How It Works" },
    { href: "#features", label: "Features" },
    { href: "#testimonials", label: "Social Proof" },
    { href: "#pricing", label: "Pricing" },
  ];
  return (
    <header className="fixed top-0 w-full z-50 h-20">
      <div className="glass h-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-400 shadow-glow" />
            <span className="font-semibold text-slate-800">ResumeGenie</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-slate-600 hover:text-teal-500 transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button>Try Free</Button>
          </div>

          <div className="md:hidden">
            <Sheet
              trigger={
                <button aria-label="Open menu" className="h-10 w-10 rounded-full glass grid place-items-center text-slate-700">
                  ☰
                </button>
              }
            >
              {({ close }) => (
                <div className="flex flex-col">
                  {navLinks.map((link) => (
                    <a key={link.href} href={link.href} onClick={close} className="text-slate-700 hover:text-teal-600 transition-colors">
                      {link.label}
                    </a>
                  ))}
                  <Button className="mt-4" onClick={close}>Try Free</Button>
                </div>
              )}
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}


import { Link, useLocation } from "wouter";
import { Menu, X, BarChart3, ClipboardList, ChevronDown, ChevronUp, Gamepad2 } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMerja, setShowMerja] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-border/30 shadow-sm">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-heading font-bold text-base text-primary hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Gamepad2 className="w-4 h-4 text-white" />
          </div>
          <span className="hidden sm:inline">توجهات الألعاب الثقافية</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link href="/" className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium ${location === "/survey2" || location === "/" ? "text-primary bg-primary/8" : "text-foreground/60 hover:text-primary hover:bg-primary/5"}`}>
            <ClipboardList className="w-4 h-4" />
            <span>الاستبيان</span>
          </Link>
          <div className="relative">
            <button
              onClick={() => setShowMerja(!showMerja)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium ${showMerja ? "text-primary bg-primary/8" : "text-foreground/60 hover:text-primary hover:bg-primary/5"}`}
              data-testid="button-merja-toggle"
            >
              <BarChart3 className="w-4 h-4" />
              <span>المزيد</span>
              {showMerja ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {showMerja && (
              <div className="absolute top-full left-0 right-auto mt-1.5 bg-white border border-border/50 rounded-xl shadow-xl p-1.5 min-w-[200px] z-50">
                <Link href="/survey1/login" className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all text-sm" onClick={() => setShowMerja(false)}>
                  <ClipboardList className="w-4 h-4" />
                  الاستبيان الأول
                </Link>
                <Link href="/login" className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all text-sm" onClick={() => setShowMerja(false)}>
                  <BarChart3 className="w-4 h-4" />
                  لوحة البيانات ١
                </Link>
                <Link href="/survey2/login" className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all text-sm" onClick={() => setShowMerja(false)}>
                  <BarChart3 className="w-4 h-4" />
                  لوحة البيانات ٢
                </Link>
              </div>
            )}
          </div>
        </nav>

        <button 
          className="md:hidden p-2 rounded-lg text-foreground/70 hover:bg-muted transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-menu-toggle"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border/30 p-3 bg-white/95 backdrop-blur-lg">
          <nav className="flex flex-col gap-0.5">
            <Link href="/" className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-foreground hover:text-primary hover:bg-primary/5 text-sm font-medium" onClick={() => setIsOpen(false)}>
              <ClipboardList className="w-4 h-4" />
              الاستبيان
            </Link>
            <button
              onClick={() => setShowMerja(!showMerja)}
              className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-foreground hover:text-primary hover:bg-primary/5 text-sm font-medium"
            >
              <BarChart3 className="w-4 h-4" />
              <span>المزيد</span>
              {showMerja ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {showMerja && (
              <div className="mr-6 border-r-2 border-primary/20 pr-3 space-y-0.5 mt-1">
                <Link href="/survey1/login" className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-foreground/70 hover:text-primary text-sm" onClick={() => { setIsOpen(false); setShowMerja(false); }}>
                  <ClipboardList className="w-4 h-4" />
                  الاستبيان الأول
                </Link>
                <Link href="/login" className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-foreground/70 hover:text-primary text-sm" onClick={() => { setIsOpen(false); setShowMerja(false); }}>
                  <BarChart3 className="w-4 h-4" />
                  لوحة البيانات ١
                </Link>
                <Link href="/survey2/login" className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-foreground/70 hover:text-primary text-sm" onClick={() => { setIsOpen(false); setShowMerja(false); }}>
                  <BarChart3 className="w-4 h-4" />
                  لوحة البيانات ٢
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

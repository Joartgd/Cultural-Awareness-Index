import { Link, useLocation } from "wouter";
import { Menu, X, BarChart3, ClipboardList, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMerja, setShowMerja] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/survey2" className="flex items-center gap-2 font-heading font-bold text-lg text-primary hover:opacity-80 transition-opacity">
          <span className="text-2xl">🎮</span>
          <span>تحليل توجهات الألعاب الثقافية</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/survey2" className={`flex items-center gap-2 transition-colors font-medium ${location === "/survey2" || location === "/" ? "text-primary" : "text-foreground/80 hover:text-primary"}`}>
            <ClipboardList className="w-4 h-4" />
            <span>الاستبيان</span>
          </Link>
          <div className="relative">
            <button
              onClick={() => setShowMerja(!showMerja)}
              className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors font-medium"
              data-testid="button-merja-toggle"
            >
              <BarChart3 className="w-4 h-4" />
              <span>مرجع</span>
              {showMerja ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {showMerja && (
              <div className="absolute top-full left-0 right-auto mt-2 bg-background border border-border rounded-lg shadow-lg p-3 min-w-[200px] z-50">
                <Link href="/survey1/login" className="flex items-center gap-2 py-2 px-3 rounded-md text-foreground/80 hover:text-primary hover:bg-secondary/30 transition-colors" onClick={() => setShowMerja(false)}>
                  <ClipboardList className="w-4 h-4" />
                  الاستبيان الأول
                </Link>
                <Link href="/login" className="flex items-center gap-2 py-2 px-3 rounded-md text-foreground/80 hover:text-primary hover:bg-secondary/30 transition-colors" onClick={() => setShowMerja(false)}>
                  <BarChart3 className="w-4 h-4" />
                  لوحة البيانات ١
                </Link>
                <Link href="/survey2/login" className="flex items-center gap-2 py-2 px-3 rounded-md text-foreground/80 hover:text-primary hover:bg-secondary/30 transition-colors" onClick={() => setShowMerja(false)}>
                  <BarChart3 className="w-4 h-4" />
                  لوحة البيانات ٢
                </Link>
              </div>
            )}
          </div>
        </nav>

        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-menu-toggle"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border p-4 bg-background">
          <nav className="flex flex-col gap-2">
            <Link href="/survey2" className="flex items-center gap-2 py-2 text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
              <ClipboardList className="w-4 h-4" />
              الاستبيان
            </Link>
            <button
              onClick={() => setShowMerja(!showMerja)}
              className="flex items-center gap-2 py-2 text-foreground hover:text-primary font-medium"
            >
              <BarChart3 className="w-4 h-4" />
              <span>مرجع</span>
              {showMerja ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {showMerja && (
              <div className="mr-6 border-r-2 border-primary/20 pr-4 space-y-1">
                <Link href="/survey1/login" className="flex items-center gap-2 py-2 text-foreground/80 hover:text-primary text-sm" onClick={() => { setIsOpen(false); setShowMerja(false); }}>
                  <ClipboardList className="w-4 h-4" />
                  الاستبيان الأول
                </Link>
                <Link href="/login" className="flex items-center gap-2 py-2 text-foreground/80 hover:text-primary text-sm" onClick={() => { setIsOpen(false); setShowMerja(false); }}>
                  <BarChart3 className="w-4 h-4" />
                  لوحة البيانات ١
                </Link>
                <Link href="/survey2/login" className="flex items-center gap-2 py-2 text-foreground/80 hover:text-primary text-sm" onClick={() => { setIsOpen(false); setShowMerja(false); }}>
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

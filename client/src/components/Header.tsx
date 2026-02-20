import { Link, useLocation } from "wouter";
import { Menu, X, BarChart3, ClipboardList } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const isSurvey2 = location.startsWith("/survey2");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl text-primary hover:opacity-80 transition-opacity">
          <span className="text-2xl">🌴</span>
          <span>مؤشر الوعي الثقافي</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className={`flex items-center gap-2 transition-colors font-medium ${!isSurvey2 && (location === "/" || location === "") ? "text-primary" : "text-foreground/80 hover:text-primary"}`}>
            <ClipboardList className="w-4 h-4" />
            <span>الاستبيان الأول</span>
          </Link>
          <Link href="/survey2" className={`flex items-center gap-2 transition-colors font-medium ${location.startsWith("/survey2") ? "text-primary" : "text-foreground/80 hover:text-primary"}`}>
            <ClipboardList className="w-4 h-4" />
            <span>الاستبيان الثاني</span>
          </Link>
          <Link href="/login" className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors font-medium">
            <BarChart3 className="w-4 h-4" />
            <span>لوحة البيانات ١</span>
          </Link>
          <Link href="/survey2/login" className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors font-medium">
            <BarChart3 className="w-4 h-4" />
            <span>لوحة البيانات ٢</span>
          </Link>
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
          <nav className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 py-2 text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
              <ClipboardList className="w-4 h-4" />
              الاستبيان الأول
            </Link>
            <Link href="/survey2" className="flex items-center gap-2 py-2 text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
              <ClipboardList className="w-4 h-4" />
              الاستبيان الثاني
            </Link>
            <div className="border-t border-border pt-2">
              <Link href="/login" className="flex items-center gap-2 py-2 text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
                <BarChart3 className="w-4 h-4" />
                لوحة البيانات ١
              </Link>
              <Link href="/survey2/login" className="flex items-center gap-2 py-2 text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
                <BarChart3 className="w-4 h-4" />
                لوحة البيانات ٢
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

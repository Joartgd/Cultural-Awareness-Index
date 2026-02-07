import { Link } from "wouter";
import { Menu, X, BarChart3 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-heading font-bold text-xl text-primary hover:opacity-80 transition-opacity">
            <span className="text-2xl">🌴</span>
            <span>مؤشر الوعي الثقافي</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/">
            <a className="text-foreground/80 hover:text-primary transition-colors font-medium">الرئيسية</a>
          </Link>
          <Link href="/dashboard">
            <a className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors font-medium">
              <BarChart3 className="w-4 h-4" />
              <span>لوحة البيانات</span>
            </a>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-border p-4 bg-background">
          <nav className="flex flex-col gap-4">
            <Link href="/">
              <a className="block py-2 text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>الرئيسية</a>
            </Link>
            <Link href="/dashboard">
              <a className="block py-2 text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>لوحة البيانات</a>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

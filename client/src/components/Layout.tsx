import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Home, BookOpen, Calculator, FlaskConical, Brain, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "الرئيسية", icon: Home, color: "text-purple-600" },
    { href: "/reading", label: "القراءة", icon: BookOpen, color: "text-blue-500" },
    { href: "/math", label: "الرياضيات", icon: Calculator, color: "text-yellow-500" },
    { href: "/science", label: "العلوم", icon: FlaskConical, color: "text-green-500" },
    { href: "/ai-vr", label: "الذكاء الاصطناعي", icon: Brain, color: "text-pink-500" },
    { href: "/gifted", label: "الموهوبين", icon: Sparkles, color: "text-orange-500" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 to-white font-sans" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full glass-panel border-b-0 rounded-b-3xl mx-auto max-w-7xl mt-2 px-4 py-3">
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-2xl">🚀</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl md:text-2xl font-heading text-primary leading-tight">أطفال الرؤية</h1>
                <span className="text-xs text-muted-foreground font-medium">الروضة 16 بالخبر</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/50 p-1.5 rounded-full border border-white/60 shadow-sm">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "rounded-full px-4 py-2 font-heading text-lg transition-all hover:bg-white hover:shadow-md hover:-translate-y-0.5",
                      isActive ? "bg-white shadow-md text-primary scale-105" : "text-muted-foreground hover:text-primary"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5 ml-2", item.color)} />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-2 p-4 glass-panel rounded-3xl mx-4 animate-in slide-in-from-top-5">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-lg font-heading rounded-xl"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <item.icon className={cn("w-6 h-6 ml-3", item.color)} />
                    {item.label}
                  </Button>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 container py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 bg-white/60 backdrop-blur-sm border-t border-purple-100">
        <div className="container text-center">
          <div className="flex justify-center gap-6 mb-6">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center rotate-3 hover:rotate-0 transition-transform">
              <span className="text-3xl">📚</span>
            </div>
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center -rotate-3 hover:rotate-0 transition-transform">
              <span className="text-3xl">🎨</span>
            </div>
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center rotate-3 hover:rotate-0 transition-transform">
              <span className="text-3xl">🧩</span>
            </div>
          </div>
          <p className="text-primary font-heading text-lg mb-2">منصة أطفال الرؤية - الروضة السادسة عشر بالخبر</p>
          <p className="text-muted-foreground text-sm">
            بإشراف المديرة: <span className="font-bold text-purple-600">عفاف عبدالرحمن الحويل</span> | 
            الوكيلة: <span className="font-bold text-purple-600">سامرة العبدالمحسن</span>
          </p>
          <p className="text-xs text-muted-foreground mt-4 opacity-50">© 2025 جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}

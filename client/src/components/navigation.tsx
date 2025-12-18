import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "#concept", label: "О нас" },
  { href: "#houses", label: "Дома" },
  { href: "#services", label: "Услуги" },
  { href: "#gallery", label: "Галерея" },
  { href: "#faq", label: "FAQ" },
  { href: "#booking", label: "Контакты" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16 lg:h-20">
            <button
              onClick={() => scrollToSection("#hero")}
              className="flex items-center gap-2 group"
              data-testid="link-logo"
            >
              <Trees className={`w-7 h-7 transition-colors duration-300 ${
                isScrolled ? "text-primary" : "text-white"
              }`} />
              <span className={`font-serif text-xl font-semibold transition-colors duration-300 ${
                isScrolled ? "text-foreground" : "text-white"
              }`}>
                Лесная Тишина
              </span>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 hover-elevate ${
                    isScrolled
                      ? "text-foreground/80 hover:text-foreground"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-testid={`link-nav-${item.href.slice(1)}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="tel:+79685268068"
                className={`hidden sm:flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
                data-testid="link-phone-header"
              >
                <Phone className="w-4 h-4" />
                <span>+7 (968) 526-80-68</span>
              </a>

              <Button
                onClick={() => scrollToSection("#booking")}
                variant={isScrolled ? "default" : "outline"}
                className={`hidden md:flex ${
                  !isScrolled && "border-white/50 text-white backdrop-blur-sm bg-white/10"
                }`}
                data-testid="button-book-header"
              >
                Забронировать
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className={`lg:hidden ${!isScrolled && "text-white"}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu-toggle"
                aria-label={isMobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-16 z-40 bg-background/98 backdrop-blur-lg border-b border-border lg:hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="px-4 py-3 text-left text-base font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors"
                  data-testid={`link-mobile-nav-${item.href.slice(1)}`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:+79685268068"
                className="flex items-center gap-2 px-4 py-3 text-base font-medium text-primary"
                data-testid="link-phone-mobile"
              >
                <Phone className="w-4 h-4" />
                +7 (968) 526-80-68
              </a>
              <Button
                onClick={() => scrollToSection("#booking")}
                className="mt-2"
                data-testid="button-book-mobile"
              >
                Забронировать
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

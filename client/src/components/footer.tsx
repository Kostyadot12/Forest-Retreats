import { Trees, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              onClick={() => scrollToSection("#hero")}
              className="flex items-center gap-2 mb-4"
              data-testid="link-footer-logo"
            >
              <Trees className="w-6 h-6 text-primary" />
              <span className="font-serif text-lg font-semibold text-foreground">
                Лесная Тишина
              </span>
            </button>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Уютные домики в лесу для отдыха от городской суеты. 
              Банный чан, сауна, природа и тишина.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">Навигация</h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => scrollToSection("#concept")}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="link-footer-concept"
                >
                  О нас
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#houses")}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="link-footer-houses"
                >
                  Дома
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#services")}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="link-footer-services"
                >
                  Услуги
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("#booking")}
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="link-footer-booking"
                >
                  Бронирование
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">Услуги</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>Банный чан на дровах</li>
              <li>Финская сауна</li>
              <li>Мангал и костровая чаша</li>
              <li>Настольные игры</li>
              <li>Тюбинги зимой</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+79685268068"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-footer-phone"
                >
                  <Phone className="w-4 h-4" />
                  +7 (968) 526-80-68
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@lesnaya-tishina.ru"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-footer-email"
                >
                  <Mail className="w-4 h-4" />
                  info@lesnaya-tishina.ru
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Московская область, 43 км от МКАД</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Лесная Тишина. Все права защищены.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <button 
              className="hover:text-foreground transition-colors"
              data-testid="link-privacy"
            >
              Политика конфиденциальности
            </button>
            <button 
              className="hover:text-foreground transition-colors"
              data-testid="link-terms"
            >
              Договор оферты
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

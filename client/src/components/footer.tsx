import { MapPin } from "lucide-react";

const logoImage = "/optimized/2025-12-19_15.58.30-removebg-preview_1766149671232.webp";

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      window.history.pushState(null, "", href);
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-10 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              onClick={() => scrollToSection("#hero")}
              className="flex items-center gap-2 mb-4"
              data-testid="link-footer-logo"
            >
              <img 
                src={logoImage} 
                alt="ProGlamp Сосны" 
                loading="lazy"
                decoding="async"
                className="h-16 w-auto object-contain"
              />
            </button>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Загородный отдых в сосновом лесу недалеко от Кирова.
              Новые уютные домики, баня, мангальная зона.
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
              <li>Русская баня на дровах</li>
              <li>Мангальная зона</li>
              <li>Chill Zone</li>
              <li>Прогулки по лесу</li>
              <li>Закрытая парковка</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://yandex.ru/maps/11070/kirov-oblast/house/kirovskaya_ulitsa_15/YEAYcg5hQUwHQFtifXtzeXRrZg==/?ll=49.491890%2C58.728882&z=17.12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-address-footer"
                >
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Кировская улица, 15, пгт. Мурыгино, Юрьянский район, Кировская область</span>
                </a>
              </li>
              <li className="text-sm text-muted-foreground mt-4">
                <p className="font-medium text-foreground mb-1">Условия проживания:</p>
                <p>Заезд с 15:00 / Выезд до 12:00</p>
                <p>Гости старше 21 года</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} ProGlamp Сосны. Все права защищены.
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

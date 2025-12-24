import { motion } from "framer-motion";
import { ChevronDown, Trees, Mountain, Sparkles, Heart, Leaf, Star, Phone } from "lucide-react";
import { SiVk, SiTelegram } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { heroImage } from "@/lib/data";

const logoImage = "/optimized/2025-12-19_15.58.30-removebg-preview_1766149671232.webp";

function MarqueeTicker() {
  const items = [
    { icon: Trees, text: "Сосновый лес" },
    { icon: Heart, text: "Романтический отдых" },
    { icon: Mountain, text: "20 минут от Кирова" },
    { icon: Sparkles, text: "Полная перезагрузка" },
    { icon: Leaf, text: "Свежий воздух" },
    { icon: Star, text: "Новые домики" },
  ];

  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm py-3 sm:py-4 overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div key={index} className="flex items-center gap-2 sm:gap-3 text-white/90">
            <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-medium tracking-wide">{item.text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      window.history.pushState(null, "", href);
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-4 sm:mb-6"
        >
          <img 
            src={logoImage} 
            alt="ProGlamp Сосны" 
            className="h-24 sm:h-32 md:h-40 lg:h-48 w-auto mx-auto brightness-0 invert"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 sm:mb-6"
        >
          ProGlamp Сосны
          <br />
          <span className="text-white/90 sm:whitespace-nowrap text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">загородный отдых в сосновом лесу</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2"
        >
          Природа и комфорт дополняют друг друга. Всего 20 минут от Кирова — и вы в месте, где время замедляется.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-4 sm:px-0"
        >
          <Button
            size="lg"
            onClick={() => {
              if (typeof window !== 'undefined' && (window as any).ym) {
                (window as any).ym(105945751, 'reachGoal', 'book_button_click');
              }
              scrollToSection("#booking");
            }}
            className="w-full sm:w-auto text-base px-8 py-5 sm:px-10 sm:py-6"
            data-testid="button-book-hero"
          >
            Забронировать
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection("#houses")}
            className="w-full sm:w-auto text-base px-8 py-5 sm:px-10 sm:py-6 border-white/40 text-white backdrop-blur-sm bg-white/10"
            data-testid="button-view-houses-hero"
          >
            Смотреть дома
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center gap-3 mt-6"
        >
          <a
            href="https://vk.com/club234228629"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-vk-hero"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-white/40 text-white backdrop-blur-sm bg-white/10 px-4 sm:px-6"
            >
              <SiVk className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">ВКонтакте</span>
              <span className="sm:hidden">VK</span>
            </Button>
          </a>
          <a
            href="https://t.me/+79583980856"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-telegram-hero"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-white/40 text-white backdrop-blur-sm bg-white/10 px-4 sm:px-6"
            >
              <SiTelegram className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Телеграм</span>
              <span className="sm:hidden">TG</span>
            </Button>
          </a>
          <a
            href="tel:+79583980856"
            data-testid="button-call-hero"
          >
            <Button
              variant="outline"
              size="lg"
              className="border-white/40 text-white backdrop-blur-sm bg-white/10 px-4 sm:px-6"
            >
              <Phone className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Позвонить</span>
              <span className="sm:hidden">Звонок</span>
            </Button>
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="inline-block mt-6 sm:mt-8 text-white/70 text-sm sm:text-lg tracking-wide"
          data-testid="text-location-hero"
        >
          Кировская область, 20 минут от Кирова
        </motion.p>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, repeat: Infinity, repeatType: "reverse", repeatDelay: 0.5 }}
        onClick={() => scrollToSection("#concept")}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors z-20"
        aria-label="Прокрутить вниз"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>

      <MarqueeTicker />
    </section>
  );
}

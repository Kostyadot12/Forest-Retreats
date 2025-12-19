import { motion } from "framer-motion";
import { ChevronDown, Trees, Mountain, Sparkles, Heart, Leaf, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroImage } from "@/lib/data";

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
    <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm py-4 overflow-hidden">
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
          <div key={index} className="flex items-center gap-3 text-white/90">
            <item.icon className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wide">{item.text}</span>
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
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
        >
          ProGlamp Сосны
          <br />
          <span className="text-white/90 whitespace-nowrap">загородный отдых в сосновом лесу</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/80 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Природа и комфорт дополняют друг друга. Всего 20 минут от Кирова — и вы в месте, где время замедляется.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={() => scrollToSection("#booking")}
            className="text-base px-10 py-6 text-lg"
            data-testid="button-book-hero"
          >
            Забронировать
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection("#houses")}
            className="text-base px-10 py-6 text-lg border-white/40 text-white backdrop-blur-sm bg-white/10"
            data-testid="button-view-houses-hero"
          >
            Смотреть дома
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="inline-block mt-10 text-white/70 text-lg tracking-wide"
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

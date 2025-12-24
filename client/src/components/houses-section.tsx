import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Users, Layers, Maximize, Bath, Flame, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { housesData } from "@/lib/data";
import type { HouseData } from "@shared/schema";

function HouseCard({ house, index }: { house: HouseData; index: number }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isModalOpen) {
      house.images.forEach((src) => {
        if (!loadedImages.has(src)) {
          const img = new Image();
          img.src = src;
          img.onload = () => {
            setLoadedImages((prev) => new Set(prev).add(src));
          };
        }
      });
    }
  }, [isModalOpen, house.images, loadedImages]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % house.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + house.images.length) % house.images.length);
  };

  const scrollToBooking = () => {
    if (typeof window !== 'undefined' && (window as any).ym) {
      (window as any).ym(105945751, 'reachGoal', 'book_button_click');
    }
    setIsModalOpen(false);
    window.history.pushState(null, "", "#booking");
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.15 }}
      >
        <Card 
          className="group cursor-pointer overflow-hidden hover-elevate"
          onClick={() => setIsModalOpen(true)}
          data-testid={`card-house-${house.id}`}
        >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={house.images[0]}
            alt={house.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex gap-2">
            {house.hasSauna && (
              <div className="bg-white/90 backdrop-blur-sm px-2 py-1 sm:px-3 sm:py-1.5 rounded-md flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-medium">
                <Flame className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500" />
                Русская баня
              </div>
            )}
            {house.hasBathTub && (
              <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-md flex items-center gap-1.5 text-sm font-medium">
                <Bath className="w-4 h-4 text-blue-500" />
                Чан
              </div>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-1 sm:mb-2">
              {house.name}
            </h3>
            <p className="text-white/80 text-xs sm:text-sm mb-2 sm:mb-3">
              вместимость до {house.maxGuests} {house.maxGuests === 1 ? "человека" : "человек"}
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
            {house.description}
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-5 text-xs sm:text-sm">
            {house.features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-1 sm:gap-1.5 text-muted-foreground">
                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                {feature}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <Button data-testid={`button-book-house-${house.id}`}>
              Подробнее
            </Button>
            <div className="text-right">
              <p className="text-xl sm:text-2xl font-bold text-foreground" data-testid={`text-price-${house.id}`}>
                от {house.priceFrom.toLocaleString()} ₽
              </p>
              <p className="text-xs text-muted-foreground">за сутки</p>
            </div>
          </div>
        </div>
        </Card>
      </motion.div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto overflow-x-visible sm:overflow-visible">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">{house.name}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {house.area} кв.м, до {house.maxGuests} гостей, от {house.priceFrom.toLocaleString()} руб/сут
            </DialogDescription>
          </DialogHeader>
          
          <div className="relative mt-4">
            {house.images.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute -left-4 sm:-left-14 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 sm:p-4 shadow-lg hover:scale-105 transition-transform"
                data-testid={`button-prev-image-${house.id}`}
                aria-label="Предыдущее фото"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
            
            <div className="aspect-[16/9] rounded-lg overflow-hidden bg-muted mx-8 sm:mx-0">
              <img
                src={house.images[currentImageIndex]}
                alt={`${house.name} - фото ${currentImageIndex + 1}`}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  loadedImages.has(house.images[currentImageIndex]) ? "opacity-100" : "opacity-0"
                }`}
              />
              {!loadedImages.has(house.images[currentImageIndex]) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </div>
            
            {house.images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute -right-4 sm:-right-14 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 sm:p-4 shadow-lg hover:scale-105 transition-transform"
                  data-testid={`button-next-image-${house.id}`}
                  aria-label="Следующее фото"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <div className="flex justify-center gap-2 mt-4">
                  {house.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        idx === currentImageIndex ? "bg-primary" : "bg-muted-foreground/30"
                      }`}
                      data-testid={`button-image-dot-${house.id}-${idx}`}
                      aria-label={`Перейти к фото ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <h4 className="font-medium text-foreground mb-3">Характеристики</h4>
              <div className="space-y-2.5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Maximize className="w-4 h-4 text-primary" />
                  <span>Площадь: {house.area} кв.м</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  <span>Этажей: {house.floors}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span>До {house.maxGuests} гостей</span>
                </div>
                {house.hasSeparateBedroom && (
                  <div className="font-medium text-foreground">Отдельная спальня</div>
                )}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-3">Удобства</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {house.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-3xl font-serif font-bold text-foreground">
                от {house.priceFrom.toLocaleString()} руб
              </p>
              <p className="text-sm text-muted-foreground">за сутки</p>
            </div>
            <Button
              size="lg"
              onClick={scrollToBooking}
              data-testid={`button-book-house-modal-${house.id}`}
            >
              Забронировать
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function HousesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="houses" className="py-20 lg:py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Проживание
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Уютные дома
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Мы продумали всё до мелочей — вам остается только отдыхать!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          {housesData.map((house, index) => (
            <HouseCard key={house.id} house={house} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

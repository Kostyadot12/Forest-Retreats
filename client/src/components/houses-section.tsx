import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Users, Layers, Maximize, Bath, Flame, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { housesData } from "@/lib/data";
import type { HouseData } from "@shared/schema";

function HouseCard({ house, index }: { house: HouseData; index: number }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % house.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + house.images.length) % house.images.length);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
      >
        <Card className="group overflow-hidden hover-elevate cursor-pointer" onClick={() => setIsModalOpen(true)} data-testid={`card-house-${house.id}`}>
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={house.images[0]}
              alt={house.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="font-serif text-xl text-white font-semibold mb-1">{house.name}</h3>
              <p className="text-white/80 text-sm">от {house.priceFrom.toLocaleString()} руб/сут</p>
            </div>
            <div className="absolute top-4 right-4 flex flex-wrap gap-2">
              {house.hasSauna && (
                <Badge variant="secondary" className="bg-white/90 text-foreground">
                  <Flame className="w-3 h-3 mr-1" />
                  Сауна
                </Badge>
              )}
              {house.hasBathTub && (
                <Badge variant="secondary" className="bg-white/90 text-foreground">
                  <Bath className="w-3 h-3 mr-1" />
                  Чан
                </Badge>
              )}
            </div>
          </div>
          <div className="p-5">
            <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Maximize className="w-4 h-4" />
                <span>{house.area} кв.м</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                <span>{house.floors} {house.floors === 1 ? "этаж" : "этажа"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span>до {house.maxGuests} гостей</span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
              {house.description}
            </p>
            <Button variant="outline" className="w-full" data-testid={`button-view-house-${house.id}`}>
              Подробнее
            </Button>
          </div>
        </Card>
      </motion.div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">{house.name}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {house.area} кв.м, до {house.maxGuests} гостей, от {house.priceFrom.toLocaleString()} руб/сут
            </DialogDescription>
          </DialogHeader>
          
          <div className="relative aspect-[16/9] rounded-lg overflow-hidden mt-4">
            <img
              src={house.images[currentImageIndex]}
              alt={`${house.name} - фото ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            {house.images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 hover-elevate"
                  data-testid={`button-prev-image-${house.id}`}
                  aria-label="Предыдущее фото"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 hover-elevate"
                  data-testid={`button-next-image-${house.id}`}
                  aria-label="Следующее фото"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {house.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        idx === currentImageIndex ? "bg-white" : "bg-white/50"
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
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Maximize className="w-4 h-4" />
                  <span>Площадь: {house.area} кв.м</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span>Этажей: {house.floors}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>До {house.maxGuests} гостей</span>
                </div>
                {house.hasSeparateBedroom && (
                  <div className="text-primary font-medium">Отдельная спальня</div>
                )}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-3">Удобства</h4>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {house.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-2xl font-serif font-bold text-foreground">
                от {house.priceFrom.toLocaleString()} руб
              </p>
              <p className="text-sm text-muted-foreground">за сутки</p>
            </div>
            <Button
              size="lg"
              onClick={() => {
                setIsModalOpen(false);
                document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
              }}
              data-testid={`button-book-house-${house.id}`}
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
    <section id="houses" className="py-20 lg:py-32 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Выберите свой вариант
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            Дома для проживания
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {housesData.map((house, index) => (
            <HouseCard key={house.id} house={house} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

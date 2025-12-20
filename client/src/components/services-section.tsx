import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Flame, Utensils, Wine, ChevronLeft, ChevronRight } from "lucide-react";
import { servicesData } from "@/lib/data";
import type { ServiceData } from "@shared/schema";

function ServiceImageCarousel({ service }: { service: ServiceData }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = service.images || [service.image];

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      {images.length > 1 && (
        <button
          onClick={prevImage}
          className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-2.5 sm:p-3 shadow-lg hover:scale-105 transition-transform"
          data-testid={`button-prev-service-image-${service.id}`}
          aria-label="Предыдущее фото"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}
      
      <div className="aspect-[4/3] rounded-lg overflow-hidden mx-6 sm:mx-0 relative bg-muted">
        <img
          src={images[currentIndex]}
          alt={`${service.name} - фото ${currentIndex + 1}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
      </div>
      
      {images.length > 1 && (
        <>
          <button
            onClick={nextImage}
            className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-2.5 sm:p-3 shadow-lg hover:scale-105 transition-transform"
            data-testid={`button-next-service-image-${service.id}`}
            aria-label="Следующее фото"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <div className="flex justify-center gap-1.5 mt-3">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                data-testid={`button-service-image-dot-${service.id}-${idx}`}
                aria-label={`Перейти к фото ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-12 sm:py-20 lg:py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-14"
        >
          <p className="text-primary text-xs sm:text-sm tracking-widest uppercase mb-3 sm:mb-4">
            Досуг и отдых
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-semibold text-foreground">
            На территории
          </h2>
        </motion.div>

        <div className="space-y-10 sm:space-y-16">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
              data-testid={`service-card-${service.id}`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                {service.images && service.images.length > 1 ? (
                  <ServiceImageCarousel service={service} />
                ) : (
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                )}
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  {service.id === "sauna" && (
                    <Flame className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500" />
                  )}
                  {service.id === "bbq" && (
                    <Utensils className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600" />
                  )}
                  {service.id === "chillzone" && (
                    <Wine className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
                  )}
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">
                    {service.id === "sauna" ? "Баня" : service.id === "bbq" ? "Барбекю" : "Бар"}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-semibold text-foreground mb-3 sm:mb-4" data-testid={`text-service-name-${service.id}`}>
                  {service.name}
                </h3>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

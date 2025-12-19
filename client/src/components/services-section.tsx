import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Utensils } from "lucide-react";
import { servicesData } from "@/lib/data";

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-12 sm:py-20 lg:py-28 bg-card" ref={ref}>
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
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  {service.id === "sauna" ? (
                    <Flame className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500" />
                  ) : (
                    <Utensils className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600" />
                  )}
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">
                    {service.id === "sauna" ? "Баня" : "Барбекю"}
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

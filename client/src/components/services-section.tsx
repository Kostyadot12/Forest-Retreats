import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Users, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { servicesData } from "@/lib/data";

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 lg:py-32 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Дополнительные услуги
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            Для вашего комфорта
          </h2>
        </motion.div>

        <div className="space-y-16 lg:space-y-24">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              </div>

              <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground mb-4">
                  {service.name}
                </h3>
                <p className="text-muted-foreground text-base lg:text-lg leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  {service.duration && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{service.duration}</span>
                    </div>
                  )}
                  {service.capacity && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      <span>{service.capacity}</span>
                    </div>
                  )}
                </div>

                <Card className="p-5 mb-6">
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-serif font-bold text-foreground">
                      {service.price.toLocaleString()} руб
                    </span>
                    <span className="text-sm text-muted-foreground">за сеанс</span>
                  </div>
                  
                  {service.extras && service.extras.length > 0 && (
                    <div className="space-y-2 pt-3 border-t border-border">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">
                        Дополнительно
                      </p>
                      {service.extras.map((extra, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-1.5 text-muted-foreground">
                            <Plus className="w-3 h-3" />
                            {extra.name}
                          </span>
                          <span className="text-foreground font-medium">
                            {extra.price.toLocaleString()} руб
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>

                <Button 
                  size="lg" 
                  onClick={scrollToBooking}
                  data-testid={`button-book-service-${service.id}`}
                >
                  Забронировать
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

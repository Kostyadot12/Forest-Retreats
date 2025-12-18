import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Droplets, Users, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { servicesData } from "@/lib/data";

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            СПА и отдых
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            Дополнительные услуги
          </h2>
        </motion.div>

        <div className="space-y-16">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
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
                <div className="flex items-center gap-3 mb-4">
                  {service.id === "sauna" ? (
                    <Flame className="w-8 h-8 text-orange-500" />
                  ) : (
                    <Droplets className="w-8 h-8 text-blue-500" />
                  )}
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">
                    {service.id === "sauna" ? "Парная" : "Купель"}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground mb-4" data-testid={`text-service-name-${service.id}`}>
                  {service.name}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-6 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    {service.duration}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    {service.capacity}
                  </div>
                </div>

                {service.extras && (
                  <div className="mb-6">
                    <p className="text-sm font-medium text-foreground mb-2">Дополнительно:</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {service.extras.map((extra, idx) => (
                        <li key={idx} className="flex items-center justify-between">
                          <span>{extra.name}</span>
                          <span className="font-medium">+{extra.price.toLocaleString()} руб</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-end gap-6 flex-wrap">
                  <div>
                    <span className="text-sm text-muted-foreground">от</span>
                    <span className="text-3xl font-serif font-bold text-foreground ml-2">
                      {service.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground ml-1">руб</span>
                  </div>
                  <Button onClick={scrollToBooking} data-testid={`button-book-service-${service.id}`}>
                    Забронировать
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

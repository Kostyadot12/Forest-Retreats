import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Gift, Calendar, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const promotions = [
  {
    icon: Gift,
    title: "Романтический отдых",
    description: "Идеально для пар: уединённый домик, тишина соснового леса, время вдвоём.",
    badge: "ХИТ"
  },
  {
    icon: Calendar,
    title: "Выходные с близкими",
    description: "Спокойный отдых в кругу семьи или праздник с друзьями.",
    badge: "ТОП"
  },
  {
    icon: Star,
    title: "Полная перезагрузка",
    description: "Отключитесь от города, отдохните в тишине соснового леса.",
    badge: "NEW"
  }
];

export function PromotionsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="promotions" className="py-20 lg:py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Преимущества
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            Почему мы
          </h2>
          <p className="text-muted-foreground text-base mt-4 max-w-xl mx-auto">
            Всё для комфортного отдыха от городской суеты
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {promotions.map((promo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full relative overflow-visible" data-testid={`card-promo-${index}`}>
                <Badge 
                  className="absolute -top-3 -right-3 text-sm px-3 py-1"
                  variant="default"
                  data-testid={`badge-promo-${index}`}
                >
                  {promo.badge}
                </Badge>
                <promo.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3" data-testid={`text-promo-title-${index}`}>
                  {promo.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {promo.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

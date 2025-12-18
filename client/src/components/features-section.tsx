import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { 
  Trees, 
  Flame, 
  Utensils, 
  Thermometer, 
  Coffee, 
  Shirt,
  Mountain,
  Wifi,
  Car
} from "lucide-react";

const features = [
  {
    icon: Trees,
    title: "Панорамный вид на лес",
    description: "Каждый дом с видом на сосновый бор"
  },
  {
    icon: Flame,
    title: "Дровяная сауна",
    description: "Классическая парная с мягким паром"
  },
  {
    icon: Utensils,
    title: "Мангальная зона",
    description: "Беседка, мангал, все для барбекю"
  },
  {
    icon: Thermometer,
    title: "Теплый пол",
    description: "Комфортная температура круглый год"
  },
  {
    icon: Coffee,
    title: "Кухня с посудой",
    description: "Всё для приготовления еды, чай и кофе"
  },
  {
    icon: Shirt,
    title: "Банные принадлежности",
    description: "Полотенца, тапочки, гель, шампунь"
  },
  {
    icon: Mountain,
    title: "Терраса с чаном",
    description: "Горячая купель под открытым небом"
  },
  {
    icon: Wifi,
    title: "Wi-Fi у администратора",
    description: "Связь когда нужно, detox когда хочется"
  },
  {
    icon: Car,
    title: "Бесплатная парковка",
    description: "Место для авто у каждого дома"
  }
];

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-20 lg:py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Удобства
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            В каждом доме для вас
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <div 
                className="flex items-start gap-4 p-5 rounded-lg hover-elevate transition-all"
                data-testid={`feature-item-${index}`}
              >
                <div className="shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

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
    title: "Панорамные окна",
    description: "Вид на сосновый лес из каждого домика"
  },
  {
    icon: Flame,
    title: "Баня на дровах",
    description: "Русская баня для глубокого расслабления"
  },
  {
    icon: Utensils,
    title: "Мангальная зона",
    description: "Оборудованное место для шашлыка"
  },
  {
    icon: Coffee,
    title: "Chill Zone",
    description: "Уютное пространство для разговоров"
  },
  {
    icon: Mountain,
    title: "Прогулки по лесу",
    description: "Тихий сосновый лес прямо за порогом"
  },
  {
    icon: Car,
    title: "Парковка у домика",
    description: "Закрытая территория, авто у порога"
  },
  {
    icon: Thermometer,
    title: "Тёплая атмосфера",
    description: "Уютные интерьеры с мягким светом"
  },
  {
    icon: Shirt,
    title: "Всё необходимое",
    description: "Постельное бельё, полотенца, посуда"
  },
  {
    icon: Wifi,
    title: "Новые домики",
    description: "Продуманное внутреннее пространство"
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

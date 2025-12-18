import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Smartphone, Leaf, Sparkles, PawPrint } from "lucide-react";
import { Card } from "@/components/ui/card";

const concepts = [
  {
    id: "detox",
    icon: Smartphone,
    title: "Цифровой detox",
    description: "В домах намеренно нет Wi-Fi, чтобы вы могли качественно отдохнуть от гаджетов и городского ритма. Точка доступа есть у администратора.",
  },
  {
    id: "eco",
    icon: Leaf,
    title: "Эко-туризм",
    description: "Натуральные материалы, единение с природой, чистый лесной воздух. Мы заботимся об экологии и создаем пространство гармонии.",
  },
  {
    id: "spa",
    icon: Sparkles,
    title: "СПА на природе",
    description: "Дровяная сауна, горячий банный чан под открытым небом — роскошное СПА с видом на лес в любое время года.",
  },
  {
    id: "pet",
    icon: PawPrint,
    title: "Pet-friendly",
    description: "Ждем вас и ваших пушистых друзей в гости! Пребывание с питомцем — 1000 руб. за сутки.",
  },
];

export function ConceptSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("detox");

  const activeConcept = concepts.find(c => c.id === activeTab);

  return (
    <section id="concept" className="py-20 lg:py-28 bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Концепция
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            Лесная Тишина
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Уединенная база отдыха вдали от города. Формат отдыха ориентирован на тишину, спокойствие и перезагрузку.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {concepts.map((concept) => (
            <button
              key={concept.id}
              onClick={() => setActiveTab(concept.id)}
              className={`px-5 py-3 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === concept.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover-elevate"
              }`}
              data-testid={`tab-concept-${concept.id}`}
            >
              <concept.icon className="w-4 h-4" />
              {concept.title}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="p-8 lg:p-12 max-w-3xl mx-auto text-center">
            {activeConcept && (
              <motion.div
                key={activeConcept.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <activeConcept.icon className="w-12 h-12 mx-auto mb-6 text-primary" />
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  {activeConcept.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {activeConcept.description}
                </p>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

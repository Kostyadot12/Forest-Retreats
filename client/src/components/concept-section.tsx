import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Users, Leaf, Sparkles, Trees } from "lucide-react";
import { Card } from "@/components/ui/card";

const concepts = [
  {
    id: "romantic",
    icon: Sparkles,
    title: "Романтический отдых",
    description: "Идеальное место для влюблённых пар. Уединённый домик в сосновом лесу, тишина и атмосфера для вдвоём.",
  },
  {
    id: "relax",
    icon: Leaf,
    title: "Перезагрузка",
    description: "Здесь не слышно города, не нужно спешить и ничего решать. Только вы, лес и комфортное пространство для отдыха.",
  },
  {
    id: "family",
    icon: Users,
    title: "Выходные с близкими",
    description: "Спокойный отдых в кругу семьи или праздник в узком кругу друзей. Закрытая территория и всё для комфорта.",
  },
  {
    id: "nature",
    icon: Trees,
    title: "Единение с природой",
    description: "Сосновый лес, свежий воздух и прогулки среди деревьев. Всего 20 минут от Кирова — и вы в другом мире.",
  },
];

export function ConceptSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("romantic");

  const activeConcept = concepts.find(c => c.id === activeTab);

  return (
    <section id="concept" className="py-12 sm:py-20 lg:py-28 bg-terracotta-textured" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <p className="text-primary text-xs sm:text-sm tracking-widest uppercase mb-3 sm:mb-4">
            Концепция
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-semibold text-foreground">
            Для кого подойдёт
          </h2>
          <p className="text-muted-foreground text-sm sm:text-lg mt-3 sm:mt-4 max-w-2xl mx-auto px-2">
            Отдых без шума, толп и суеты. Только вы и сосновый лес.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10"
        >
          {concepts.map((concept) => (
            <button
              key={concept.id}
              onClick={() => setActiveTab(concept.id)}
              className={`px-3 py-2 sm:px-5 sm:py-3 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 sm:gap-2 ${
                activeTab === concept.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover-elevate"
              }`}
              data-testid={`tab-concept-${concept.id}`}
            >
              <concept.icon className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">{concept.title}</span>
              <span className="sm:hidden">{concept.title.split(' ')[0]}</span>
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="p-6 sm:p-8 lg:p-12 max-w-3xl mx-auto text-center">
            {activeConcept && (
              <motion.div
                key={activeConcept.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <activeConcept.icon className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 sm:mb-6 text-primary" />
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground mb-3 sm:mb-4">
                  {activeConcept.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-lg leading-relaxed">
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

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { cabinImages } from "@/lib/data";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 lg:py-32 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-primary text-sm tracking-widest uppercase mb-4">
              О проекте
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
              Место, где время
              <br />замедляется
            </h2>
            <div className="space-y-4 text-muted-foreground text-base lg:text-lg leading-relaxed">
              <p>
                Добро пожаловать! Мы создали идеальное пространство для уединения 
                и перезагрузки. В «Лесной Тишине» нет места суете — только забота 
                о каждой детали вашего отдыха.
              </p>
              <p>
                Здесь каждый гость сможет найти свой идеальный формат отдыха: 
                будет то спокойный семейный отпуск, активный уик-энд или 
                романтическое путешествие.
              </p>
              <p>
                Представьте: всего час езды от шумной Москвы, а кажется, 
                будто вы в другом измерении. Гармония с природой в окружении 
                тишины и спокойной атмосферы.
              </p>
            </div>
            <p className="mt-8 text-foreground italic font-serif text-lg">
              Искренне ваша, команда «Лесная Тишина»
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <img
                src={cabinImages.bigCabinExterior}
                alt="Уютный домик в лесу"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="absolute -bottom-6 -left-6 lg:-left-10 bg-card border border-card-border rounded-xl p-4 lg:p-6 shadow-lg"
            >
              <p className="text-2xl lg:text-3xl font-serif font-bold text-primary">43 км</p>
              <p className="text-sm text-muted-foreground">от Москвы</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

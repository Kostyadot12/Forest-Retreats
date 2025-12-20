import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Как организовано питание?",
    answer: "Каждый дом оснащен полностью оборудованной кухней: плита, холодильник, микроволновка, чайник, вся необходимая посуда и столовые приборы. На территории есть мангальная зона. Продукты привозите с собой — ближайший магазин в 10 минутах езды."
  },
  {
    question: "Время заезда и выезда?",
    answer: "Стандартный заезд в 15:00, выезд до 12:00. Возможен ранний заезд с 10:00 и поздний выезд до 18:00 по предварительному согласованию за дополнительную плату."
  },
  {
    question: "Можно ли приехать с домашними животными?",
    answer: "Да, мы рады гостям с питомцами! Дополнительная плата — 1000 руб. за сутки. Просим соблюдать чистоту и выгуливать питомцев в специально отведенных местах."
  },
  {
    question: "Есть ли на территории связь и интернет?",
    answer: "В домах намеренно нет Wi-Fi для качественного отдыха от гаджетов. Мобильная связь есть (МТС, Мегафон ловят хорошо). При необходимости можно воспользоваться Wi-Fi у администратора."
  },
  {
    question: "Как добраться до базы?",
    answer: "Мы находимся в 60 км от МКАД по Ярославскому шоссе. На автомобиле — около 1 часа. Подробную схему проезда и координаты высылаем после бронирования."
  },
  {
    question: "Какие способы оплаты доступны?",
    answer: "Предоплата 50% при бронировании (переводом на карту или через СБП). Остаток — при заезде. Также принимаем наличные."
  },
  {
    question: "Можно ли отменить бронирование?",
    answer: "Бесплатная отмена за 7 дней до заезда. При отмене менее чем за 7 дней предоплата не возвращается. При переносе дат — предоплата сохраняется."
  }
];

export function FaqSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="py-20 lg:py-28 bg-terracotta-textured" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Информация
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            Частые вопросы
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger 
                  className="text-left font-medium text-foreground"
                  data-testid={`faq-question-${index}`}
                >
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

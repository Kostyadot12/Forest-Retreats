import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

export function VideoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="video" className="py-12 sm:py-20 lg:py-28 bg-background" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
            <Play className="w-5 h-5 text-primary" />
            <p className="text-primary text-xs sm:text-sm tracking-widest uppercase">
              Видео
            </p>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-semibold text-foreground">
            Видео-обзор
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-lg overflow-hidden shadow-xl"
        >
          <div className="aspect-video">
            <iframe
              src="https://disk.yandex.ru/i/B3Gup_CGteJm_g"
              width="100%"
              height="100%"
              frameBorder="0"
              allow="autoplay; fullscreen"
              allowFullScreen
              className="w-full h-full"
              data-testid="video-review-iframe"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

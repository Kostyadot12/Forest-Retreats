import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/IMG_0927_1766131171454.jpg";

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
          <a
            href="https://disk.yandex.ru/i/B3Gup_CGteJm_g"
            target="_blank"
            rel="noopener noreferrer"
            className="block relative aspect-video group"
            data-testid="link-video-review"
          >
            <img
              src={heroImage}
              alt="Видео-обзор ProGlamp Сосны"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center transition-all group-hover:scale-110">
                <Play className="w-8 h-8 sm:w-10 sm:h-10 text-primary ml-1" fill="currentColor" />
              </div>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-6"
        >
          <Button asChild size="lg" variant="outline">
            <a
              href="https://disk.yandex.ru/i/B3Gup_CGteJm_g"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-watch-video"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Смотреть видео
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

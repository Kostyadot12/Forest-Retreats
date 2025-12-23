import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Clock, Send, Loader2, Phone, Mail } from "lucide-react";
import { SiVk, SiTelegram } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { housesData } from "@/lib/data";

const bookingFormSchema = z.object({
  name: z.string().min(2, "Введите ваше имя"),
  phone: z.string().min(10, "Введите корректный номер телефона"),
  email: z.string().email("Введите корректный email").optional().or(z.literal("")),
  checkIn: z.string().min(1, "Выберите дату заезда"),
  checkOut: z.string().min(1, "Выберите дату выезда"),
  guests: z.string().min(1, "Укажите количество гостей"),
  houseId: z.string().optional(),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

export function BookingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      checkIn: "",
      checkOut: "",
      guests: "",
      houseId: "",
      message: "",
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          guests: parseInt(data.guests),
        }),
      });
      
      if (!response.ok) throw new Error("Ошибка отправки");
      
      // Отправка цели в Яндекс Метрику
      if (typeof window !== 'undefined' && (window as any).ym) {
        (window as any).ym(105945751, 'reachGoal', 'booking_form');
      }
      
      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Не удалось отправить заявку. Попробуйте позвонить нам.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-20 lg:py-32 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            Бронирование
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Забронируйте отдых
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Оставьте заявку и мы свяжемся с вами для уточнения деталей
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="p-6 lg:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Имя *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Ваше имя" 
                              {...field}
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Телефон *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="+7 (___) ___-__-__" 
                              type="tel"
                              {...field}
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="your@email.com" 
                            type="email"
                            {...field}
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="checkIn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Дата заезда *</FormLabel>
                          <FormControl>
                            <Input 
                              type="date" 
                              {...field}
                              data-testid="input-check-in"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="checkOut"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Дата выезда *</FormLabel>
                          <FormControl>
                            <Input 
                              type="date" 
                              {...field}
                              data-testid="input-check-out"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Количество гостей *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-guests">
                                <SelectValue placeholder="Выберите" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {[1, 2, 3, 4, 5, 6].map((num) => (
                                <SelectItem key={num} value={num.toString()}>
                                  {num} {num === 1 ? "гость" : num < 5 ? "гостя" : "гостей"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="houseId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Выбор дома</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-house">
                                <SelectValue placeholder="Любой дом" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="any">Любой дом</SelectItem>
                              {housesData.map((house) => (
                                <SelectItem key={house.id} value={house.id}>
                                  {house.name} (до {house.maxGuests} гостей)
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Пожелания</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Дополнительные пожелания, вопросы..."
                            className="resize-none"
                            rows={4}
                            {...field}
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full"
                    disabled={isSubmitting}
                    data-testid="button-submit-booking"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Отправка...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Отправить заявку
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <Card className="p-6">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Контакты
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:+79583980856"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                  data-testid="link-contact-phone"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">+7 (958) 398-08-56</p>
                    <p className="text-sm text-muted-foreground">Позвонить</p>
                  </div>
                </a>
                <a
                  href="mailto:sosenka2025@yandex.ru"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                  data-testid="link-contact-email"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">sosenka2025@yandex.ru</p>
                    <p className="text-sm text-muted-foreground">Написать</p>
                  </div>
                </a>
                <a
                  href="https://t.me/+79583980856"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                  data-testid="link-contact-telegram"
                >
                  <div className="w-10 h-10 rounded-full bg-[#0088CC]/10 flex items-center justify-center group-hover:bg-[#0088CC]/20 transition-colors">
                    <SiTelegram className="w-5 h-5 text-[#0088CC]" />
                  </div>
                  <div>
                    <p className="font-medium">ProGlamp Сосны</p>
                    <p className="text-sm text-muted-foreground">Мы в Телеграм</p>
                  </div>
                </a>
                <a
                  href="https://vk.com/club234228629"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
                  data-testid="link-contact-vk"
                >
                  <div className="w-10 h-10 rounded-full bg-[#0077FF]/10 flex items-center justify-center group-hover:bg-[#0077FF]/20 transition-colors">
                    <SiVk className="w-5 h-5 text-[#0077FF]" />
                  </div>
                  <div>
                    <p className="font-medium">ProGlamp Сосны</p>
                    <p className="text-sm text-muted-foreground">Мы ВКонтакте</p>
                  </div>
                </a>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Расположение
              </h3>
              <a
                href="https://yandex.ru/maps/11070/kirov-oblast/house/kirovskaya_ulitsa_15/YEAYcg5hQUwHQFtifXtzeXRrZg==/?ll=49.491890%2C58.728882&z=17.12"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-address-booking"
              >
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <p>Кировская улица, 15, пгт. Мурыгино, Юрьянский район, Кировская область</p>
              </a>
            </Card>

            <Card className="p-6">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Режим работы
              </h3>
              <div className="flex items-start gap-3 text-muted-foreground">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p>Заезд: с 15:00</p>
                  <p>Выезд: до 12:00</p>
                  <p className="mt-2 text-sm">Бронирование: круглосуточно</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { HouseData, ServiceData, BenefitData } from "@shared/schema";

import cabin1 from "@assets/stock_images/luxury_wooden_cabin__50e313ea.jpg";
import cabin2 from "@assets/stock_images/luxury_wooden_cabin__c9086535.jpg";
import cabin3 from "@assets/stock_images/luxury_wooden_cabin__14ba8eb4.jpg";
import interior1 from "@assets/stock_images/wooden_cabin_interio_36243b7d.jpg";
import interior2 from "@assets/stock_images/wooden_cabin_interio_28e805ff.jpg";
import hotTub1 from "@assets/stock_images/outdoor_hot_tub_saun_4d17e926.jpg";
import hotTub2 from "@assets/stock_images/outdoor_hot_tub_saun_e6381a54.jpg";
import forest from "@assets/stock_images/misty_pine_forest_mo_d9b6acb3.jpg";

export const housesData: HouseData[] = [
  {
    id: "house-1",
    name: "Дом №1",
    description: "Просторный двухэтажный дом со свободной планировкой и видом на многовековой лес. Идеально подходит для семейного отдыха или компании друзей.",
    area: 65,
    floors: 2,
    maxGuests: 4,
    hasSeparateBedroom: false,
    hasSauna: true,
    hasBathTub: true,
    priceFrom: 10000,
    features: [
      "Кондиционер",
      "Кухня со всем необходимым",
      "Smart TV со спутником",
      "Финская сауна",
      "Банный чан у террасы",
      "Костровая чаша, мангал, казан",
      "Постельное бельё и полотенца"
    ],
    images: [cabin1, interior1, cabin2]
  },
  {
    id: "house-2",
    name: "Дом №2",
    description: "Уютный двухэтажный дом с отдельной спальней на втором этаже. Вместительный вариант для большой компании или семьи с детьми.",
    area: 75,
    floors: 2,
    maxGuests: 6,
    hasSeparateBedroom: true,
    hasSauna: true,
    hasBathTub: true,
    priceFrom: 10000,
    features: [
      "Отдельная спальня",
      "Винный холодильник",
      "Кухня со всем необходимым",
      "Smart TV со спутником",
      "Финская сауна",
      "Банный чан у террасы",
      "Костровая чаша, мангал, казан"
    ],
    images: [cabin2, interior2, cabin1]
  },
  {
    id: "house-3",
    name: "Дом №3",
    description: "Компактный одноэтажный дом для романтического отдыха вдвоём или небольшой семьи. Уют и всё необходимое для комфортного проживания.",
    area: 36,
    floors: 1,
    maxGuests: 3,
    hasSeparateBedroom: false,
    hasSauna: false,
    hasBathTub: true,
    priceFrom: 8000,
    features: [
      "Кухня со всем необходимым",
      "Банный чан у террасы",
      "Костровая чаша, мангал",
      "Постельное бельё и полотенца",
      "Вид на лес"
    ],
    images: [cabin3, interior1, cabin2]
  },
  {
    id: "house-4",
    name: "Дом №4",
    description: "Уютный одноэтажный домик со свободной планировкой. Прекрасный выбор для тихого отдыха в окружении природы.",
    area: 36,
    floors: 1,
    maxGuests: 3,
    hasSeparateBedroom: false,
    hasSauna: false,
    hasBathTub: true,
    priceFrom: 8000,
    features: [
      "Кухня со всем необходимым",
      "Банный чан у террасы",
      "Костровая чаша, мангал",
      "Постельное бельё и полотенца",
      "Вид на лес"
    ],
    images: [cabin1, interior2, cabin3]
  }
];

export const servicesData: ServiceData[] = [
  {
    id: "bath-tub",
    name: "Банный чан на дровах",
    description: "Сибирский банный чан — новое прочтение древней традиции парения. Полностью расслабьте мышцы и тело, снизьте нервное напряжение, выведите токсины. Чаны рассчитаны на 2-6 человек и сохраняют комфортную температуру до 4 часов.",
    price: 7000,
    duration: "Топка 4-5 часов",
    capacity: "2-6 человек",
    extras: [
      { name: "Повторная топка без слива", price: 4000 },
      { name: "Цитрусы и пихтовые ветки", price: 1000 },
      { name: "Травяные запарки", price: 1000 },
      { name: "Ванна Клеопатры", price: 1500 }
    ],
    image: hotTub1
  },
  {
    id: "sauna",
    name: "Финская сауна",
    description: "Финская сауна способствует очищению организма от шлаков, повышает общий жизненный тонус, улучшает кровообращение и снимает усталость. Расположена в домах №1 и №2. Допустимо использование банных веников.",
    price: 5000,
    duration: "3 часа",
    capacity: "До 4 человек",
    image: hotTub2
  }
];

export const benefitsData: BenefitData[] = [
  {
    id: "location",
    icon: "MapPin",
    title: "43 км от Москвы",
    description: "Всего час езды от города, а кажется — другое измерение"
  },
  {
    id: "nature",
    icon: "Trees",
    title: "Многовековой лес",
    description: "Ёлки, тишина и гармония с природой"
  },
  {
    id: "dog-friendly",
    icon: "PawPrint",
    title: "Dog-friendly",
    description: "Мы любим животных и рады четвероногим гостям"
  },
  {
    id: "comfort",
    icon: "Home",
    title: "Полный комфорт",
    description: "Всё необходимое для идеального отдыха"
  },
  {
    id: "activities",
    icon: "Flame",
    title: "Активный досуг",
    description: "Тюбинги, теннис, настольные игры"
  },
  {
    id: "peace",
    icon: "Moon",
    title: "Тишина и покой",
    description: "Место, где время замедляется"
  }
];

export const heroImage = forest;
export const cabinImages = { cabin1, cabin2, cabin3, interior1, interior2 };

export const galleryImages = [
  { url: cabin1, alt: "Уютный домик в лесу" },
  { url: interior1, alt: "Интерьер гостиной" },
  { url: hotTub1, alt: "Банный чан" },
  { url: cabin2, alt: "Дом с террасой" },
  { url: forest, alt: "Лесная атмосфера" },
  { url: interior2, alt: "Спальня" },
  { url: cabin3, alt: "Вид на домик" },
  { url: hotTub2, alt: "СПА под открытым небом" },
];

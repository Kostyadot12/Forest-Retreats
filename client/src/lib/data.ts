import { HouseData, ServiceData, BenefitData } from "@shared/schema";

import heroForest from "@assets/IMG_0927_1766131171454.jpg";
import bigCabinFront from "@assets/IMG_0930_1766131171454.jpg";
import bigCabinSide from "@assets/IMG_0934-HDR_1766131171454.jpg";
import saunaFront from "@assets/IMG_0949-HDR_1766131171454.jpg";
import saunaSide from "@assets/IMG_0958-HDR_1766131171454.jpg";
import bbqZone from "@assets/IMG_0961_1766131171454.jpg";

import pineForest from "@assets/IMG_0929_1766131755609.jpg";
import chillZoneBar from "@assets/IMG_0943-HDR_1766131755609.jpg";
import interiorMirror from "@assets/IMG_1009_1766131755609.jpg";
import cabinsNight from "@assets/IMG_1073-HDR_1766131755609.jpg";
import woodenBear from "@assets/IMG_1069_1766131755609.jpg";
import chillZonePath from "@assets/IMG_1063-HDR_1766131755609.jpg";
import aframeLights from "@assets/IMG_1057-HDR_1766131755609.jpg";

export const housesData: HouseData[] = [
  {
    id: "big-cabin",
    name: "Большой А-фрейм",
    description: "Просторный двухэтажный А-образный домик с панорамными окнами и видом на сосны. Много света, тёплая атмосфера и продуманное внутреннее пространство. Идеально для романтического отдыха или праздника в узком кругу.",
    area: 45,
    floors: 2,
    maxGuests: 4,
    hasSeparateBedroom: true,
    hasSauna: true,
    hasBathTub: false,
    priceFrom: 7000,
    features: [
      "Панорамные окна",
      "Вид на сосновый лес",
      "Терраса с креслами",
      "Кухня со всем необходимым",
      "Постельное бельё и полотенца",
      "Парковка у домика",
      "Закрытая территория"
    ],
    images: [bigCabinFront, bigCabinSide]
  },
  {
    id: "small-cabin",
    name: "Маленький А-фрейм",
    description: "Уютный компактный А-образный домик для романтического отдыха вдвоём. Новый уютный домик с панорамными окнами и видом на сосны. Заезжайте налегке и просто отдыхайте — никаких бытовых забот.",
    area: 30,
    floors: 2,
    maxGuests: 2,
    hasSeparateBedroom: false,
    hasSauna: true,
    hasBathTub: false,
    priceFrom: 5000,
    features: [
      "Панорамные окна",
      "Вид на сосновый лес",
      "Терраса",
      "Кухня со всем необходимым",
      "Постельное бельё и полотенца",
      "Парковка у домика",
      "Закрытая территория"
    ],
    images: [bigCabinSide, bigCabinFront]
  }
];

export const servicesData: ServiceData[] = [
  {
    id: "sauna",
    name: "Русская баня",
    description: "Настоящая бревенчатая баня на дровах для глубокого расслабления. Снимите усталость после рабочей недели, очистите тело и душу. Баня рассчитана на компанию до 6 человек.",
    price: 3000,
    duration: "2 часа",
    capacity: "До 6 человек",
    image: saunaFront
  },
  {
    id: "bbq",
    name: "Мангальная зона",
    description: "Оборудованная мангальная зона для приготовления шашлыка и вкусных вечеров на свежем воздухе. Мангал с крышей, чтобы погода не испортила планы.",
    price: 0,
    duration: "Без ограничений",
    capacity: "Включено в проживание",
    image: bbqZone
  }
];

export const benefitsData: BenefitData[] = [
  {
    id: "location",
    icon: "MapPin",
    title: "20 минут от Кирова",
    description: "Близко от города, но уже в сосновом лесу"
  },
  {
    id: "nature",
    icon: "Trees",
    title: "Сосновый лес",
    description: "Тишина, свежий воздух и полная перезагрузка"
  },
  {
    id: "comfort",
    icon: "Home",
    title: "Новые домики",
    description: "Панорамные окна, всё продумано для комфорта"
  },
  {
    id: "sauna",
    icon: "Flame",
    title: "Баня на дровах",
    description: "Настоящая русская баня для глубокого расслабления"
  },
  {
    id: "bbq",
    icon: "Utensils",
    title: "Мангальная зона",
    description: "Оборудованное место для вкусных вечеров"
  },
  {
    id: "chill",
    icon: "Wine",
    title: "Chill Zone",
    description: "Уютное пространство для разговоров"
  }
];

export const heroImage = heroForest;
export const cabinImages = { bigCabinFront, bigCabinSide, pineForest };

export const galleryImages = [
  { url: aframeLights, alt: "А-фрейм домик с гирляндами" },
  { url: pineForest, alt: "Сосновый лес" },
  { url: chillZoneBar, alt: "Chill Zone бар" },
  { url: interiorMirror, alt: "Интерьер домика" },
  { url: cabinsNight, alt: "Домики ночью" },
  { url: woodenBear, alt: "Деревянный медведь" },
  { url: chillZonePath, alt: "Дорожка к Chill Zone" },
];

import { HouseData, ServiceData, BenefitData } from "@shared/schema";

import heroForest from "@assets/IMG_0927_1766131171454.jpg";
import saunaFront from "@assets/IMG_0949-HDR_1766131171454.jpg";
import saunaSide from "@assets/IMG_0958-HDR_1766131171454.jpg";
import bbqZone from "@assets/IMG_0961_1766131171454.jpg";

import saunaExterior from "@assets/IMG_0958-HDR_1766136307377.jpg";
import saunaRoom from "@assets/IMG_1036_1766136307377.jpg";
import saunaStove from "@assets/IMG_1038_1766136307377.jpg";
import saunaRobes from "@assets/IMG_1039_1766136307377.jpg";
import saunaInterior1 from "@assets/IMG_1040-HDR_1766136307377.jpg";
import saunaInterior2 from "@assets/IMG_1043-HDR_1766136307377.jpg";
import saunaHeater from "@assets/IMG_1047_1766136307377.jpg";
import saunaHats from "@assets/IMG_1048_1766136307377.jpg";
import saunaDecor from "@assets/IMG_1050_1766136307377.jpg";
import saunaRobesWall from "@assets/IMG_1051_1766136307377.jpg";

import chillZone1 from "@assets/IMG_0940-HDR_1766136380814.jpg";
import chillZone2 from "@assets/IMG_0943-HDR_1766136380814.jpg";
import chillZone3 from "@assets/IMG_1063-HDR_1766136380814.jpg";
import chillZoneBear from "@assets/IMG_1069_1766136380814.jpg";

import pineForest from "@assets/IMG_0929_1766131755609.jpg";
import chillZoneBar from "@assets/IMG_0943-HDR_1766131755609.jpg";
import cabinsNight from "@assets/IMG_1073-HDR_1766131755609.jpg";
import woodenBear from "@assets/IMG_1069_1766131755609.jpg";
import chillZonePath from "@assets/IMG_1063-HDR_1766131755609.jpg";
import aframeLights from "@assets/IMG_1057-HDR_1766131755609.jpg";

import bigCabinExterior from "@assets/IMG_0930_1766132101674.jpg";
import bigCabinLiving from "@assets/IMG_0989_1766132101674.jpg";
import bigCabinDining from "@assets/IMG_0993_1766132101674.jpg";
import bigCabinKitchen from "@assets/IMG_1001_1766132101674.jpg";
import bigCabinBedroom from "@assets/IMG_1008_1766132101674.jpg";
import bigCabinMirror from "@assets/IMG_1009_1766132101674.jpg";
import bigCabinBathroom from "@assets/IMG_1010_1766132101674.jpg";
import bigCabinBathroomDetails from "@assets/IMG_1013_1766132101674.jpg";
import bigCabinInterior from "@assets/IMG_1020_1766132101674.jpg";

import smallCabinExterior from "@assets/IMG_1076-HDR_1766132470678.jpg";
import smallCabinTerrace from "@assets/IMG_1082-HDR_1766132470678.jpg";
import smallCabinLiving from "@assets/IMG_1086_1766132470678.jpg";
import smallCabinBedroom from "@assets/IMG_1089_1766132470678.jpg";
import smallCabinTable from "@assets/IMG_1091_1766132470678.jpg";
import smallCabinKitchen from "@assets/IMG_1092_1766132470678.jpg";
import smallCabinBathroom from "@assets/IMG_1094_1766132470678.jpg";
import smallCabinXbox from "@assets/IMG_1095_1766132470678.jpg";
import smallCabinInterior from "@assets/IMG_20251127_154535_1766132470678.jpg";

import galleryBirdhouse from "@assets/IMG_0981_1766133149465.jpg";
import galleryTerritory from "@assets/IMG_0975-HDR_1766133149465.jpg";
import gallerySaunaExt from "@assets/IMG_0949-HDR_1766133149465.jpg";
import galleryTableSetting from "@assets/IMG_1017_1766133149465.jpg";
import gallerySaunaInt from "@assets/IMG_1043-HDR_1766133149465.jpg";
import gallerySaunaHats from "@assets/IMG_1048_1766133149465.jpg";
import galleryXbox from "@assets/IMG_1095_1766133149465.jpg";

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
    images: [
      bigCabinExterior,
      bigCabinInterior,
      bigCabinLiving,
      bigCabinKitchen,
      bigCabinDining,
      bigCabinBedroom,
      bigCabinMirror,
      bigCabinBathroom,
      bigCabinBathroomDetails
    ]
  },
  {
    id: "small-cabin",
    name: "Маленький домик",
    description: "Уютный компактный домик для романтического отдыха вдвоём. Новый уютный домик с панорамными окнами и видом на сосны. Заезжайте налегке и просто отдыхайте — никаких бытовых забот.",
    area: 30,
    floors: 1,
    maxGuests: 2,
    hasSeparateBedroom: false,
    hasSauna: true,
    hasBathTub: false,
    priceFrom: 5000,
    features: [
      "Панорамные окна",
      "Вид на сосновый лес",
      "Терраса с креслами",
      "Кухня со всем необходимым",
      "Постельное бельё и полотенца",
      "Парковка у домика",
      "Xbox с играми"
    ],
    images: [
      smallCabinExterior,
      smallCabinTerrace,
      smallCabinInterior,
      smallCabinLiving,
      smallCabinBedroom,
      smallCabinKitchen,
      smallCabinTable,
      smallCabinBathroom,
      smallCabinXbox
    ]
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
    image: saunaFront,
    images: [
      saunaExterior,
      saunaInterior1,
      saunaInterior2,
      saunaHeater,
      saunaRoom,
      saunaStove,
      saunaRobes,
      saunaRobesWall,
      saunaHats,
      saunaDecor
    ]
  },
  {
    id: "bbq",
    name: "Мангальная зона",
    description: "Оборудованная мангальная зона для приготовления шашлыка и вкусных вечеров на свежем воздухе. Мангал с крышей, чтобы погода не испортила планы.",
    price: 0,
    duration: "Без ограничений",
    capacity: "Включено в проживание",
    image: bbqZone
  },
  {
    id: "chillzone",
    name: "Chill Zone",
    description: "Уютный бар под открытым небом с неоновой подсветкой и деревянным медведем в шапке-ушанке. Идеальное место для вечерних разговоров и напитков под звёздами.",
    price: 0,
    duration: "Без ограничений",
    capacity: "Включено в проживание",
    image: chillZone2,
    images: [
      chillZone2,
      chillZone1,
      chillZone3,
      chillZoneBear
    ]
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
export const cabinImages = { bigCabinExterior, bigCabinInterior, pineForest };

export const galleryImages = [
  { url: aframeLights, alt: "А-фрейм домик с гирляндами" },
  { url: galleryTerritory, alt: "Территория с гирляндами" },
  { url: gallerySaunaExt, alt: "Баня снаружи" },
  { url: pineForest, alt: "Сосновый лес" },
  { url: chillZoneBar, alt: "Chill Zone бар" },
  { url: gallerySaunaInt, alt: "Интерьер бани" },
  { url: gallerySaunaHats, alt: "Банные шапки" },
  { url: galleryTableSetting, alt: "Сервировка стола" },
  { url: bigCabinMirror, alt: "Интерьер домика" },
  { url: cabinsNight, alt: "Домики ночью" },
  { url: woodenBear, alt: "Деревянный медведь" },
  { url: galleryBirdhouse, alt: "Кормушка для птиц" },
  { url: galleryXbox, alt: "Xbox для развлечений" },
  { url: chillZonePath, alt: "Дорожка к Chill Zone" },
];

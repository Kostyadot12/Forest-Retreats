import { HouseData, ServiceData, BenefitData } from "@shared/schema";

const opt = (name: string) => `/optimized/${name}.webp`;

const heroForest = opt("IMG_0927_1766131171454");
const saunaFront = opt("IMG_0949-HDR_1766131171454");
const bbqZone = opt("IMG_0961_1766131171454");

const saunaExterior = opt("IMG_0958-HDR_1766136307377");
const saunaRoom = opt("IMG_1036_1766136307377");
const saunaStove = opt("IMG_1038_1766136307377");
const saunaRobes = opt("IMG_1039_1766136307377");
const saunaInterior1 = opt("IMG_1040-HDR_1766136307377");
const saunaInterior2 = opt("IMG_1043-HDR_1766136307377");
const saunaHeater = opt("IMG_1047_1766136307377");
const saunaHats = opt("IMG_1048_1766136307377");
const saunaDecor = opt("IMG_1050_1766136307377");
const saunaRobesWall = opt("IMG_1051_1766136307377");

const chillZone1 = opt("IMG_0940-HDR_1766136380814");
const chillZone2 = opt("IMG_0943-HDR_1766136380814");
const chillZone3 = opt("IMG_1063-HDR_1766136380814");
const chillZoneBear = opt("IMG_1069_1766136380814");

const pineForest = opt("IMG_0929_1766131755609");
const chillZoneBar = opt("IMG_0943-HDR_1766131755609");
const cabinsNight = opt("IMG_1073-HDR_1766131755609");
const woodenBear = opt("IMG_1069_1766131755609");
const chillZonePath = opt("IMG_1063-HDR_1766131755609");
const aframeLights = opt("IMG_1057-HDR_1766131755609");

const bigCabinExterior = opt("IMG_0930_1766132101674");
const bigCabinLiving = opt("IMG_0989_1766132101674");
const bigCabinDining = opt("IMG_0993_1766132101674");
const bigCabinKitchen = opt("IMG_1001_1766132101674");
const bigCabinBedroom = opt("IMG_1008_1766132101674");
const bigCabinMirror = opt("IMG_1009_1766132101674");
const bigCabinBathroom = opt("IMG_1010_1766132101674");
const bigCabinBathroomDetails = opt("IMG_1013_1766132101674");
const bigCabinInterior = opt("IMG_1020_1766132101674");

const smallCabinExterior = opt("IMG_1076-HDR_1766132470678");
const smallCabinTerrace = opt("IMG_1082-HDR_1766132470678");
const smallCabinLiving = opt("IMG_1086_1766132470678");
const smallCabinBedroom = opt("IMG_1089_1766132470678");
const smallCabinTable = opt("IMG_1091_1766132470678");
const smallCabinKitchen = opt("IMG_1092_1766132470678");
const smallCabinBathroom = opt("IMG_1094_1766132470678");
const smallCabinXbox = opt("IMG_1095_1766132470678");
const smallCabinInterior = opt("IMG_20251127_154535_1766132470678");

const galleryBirdhouse = opt("IMG_0981_1766133149465");
const galleryTerritory = opt("IMG_0975-HDR_1766133149465");
const gallerySaunaExt = opt("IMG_0949-HDR_1766133149465");
const galleryTableSetting = opt("IMG_1017_1766133149465");
const gallerySaunaInt = opt("IMG_1043-HDR_1766133149465");
const gallerySaunaHats = opt("IMG_1048_1766133149465");
const galleryXbox = opt("IMG_1095_1766133149465");

const galleryChristmasTable = opt("2025-12-20_10.30.12_1766222338482");
const galleryBanyaSign = opt("2025-12-20_10.30.17_1766222338482");
const galleryWinterCabin = opt("2025-12-20_10.30.19_1766222338482");
const galleryChristmasBear = opt("2025-12-20_10.30.22_1766222338482");
const galleryWelcomeDecor = opt("2025-12-20_10.30.25_1766222338482");

export const housesData: HouseData[] = [
  {
    id: "big-cabin",
    name: "Дом №1 А-фрейм",
    description: "Просторный двухэтажный А-образный домик с панорамными окнами и видом на сосны. Много света, тёплая атмосфера и продуманное внутреннее пространство. Идеально для романтического отдыха или праздника в узком кругу.",
    area: 36,
    floors: 2,
    maxGuests: 4,
    hasSeparateBedroom: true,
    hasSauna: true,
    hasBathTub: false,
    priceFrom: 6990,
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
    name: "Дом №2",
    description: "Уютный компактный домик для романтического отдыха вдвоём. Новый уютный домик с панорамными окнами и видом на сосны. Заезжайте налегке и просто отдыхайте — никаких бытовых забот.",
    area: 24,
    floors: 1,
    maxGuests: 4,
    hasSeparateBedroom: false,
    hasSauna: true,
    hasBathTub: false,
    priceFrom: 5990,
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
  { url: galleryWinterCabin, alt: "Зимний А-фрейм домик" },
  { url: galleryTerritory, alt: "Территория с гирляндами" },
  { url: galleryChristmasBear, alt: "Новогодний медведь" },
  { url: pineForest, alt: "Сосновый лес" },
  { url: galleryWelcomeDecor, alt: "Добро пожаловать в ProGlamp" },
  { url: gallerySaunaInt, alt: "Интерьер бани" },
  { url: galleryBanyaSign, alt: "Указатель на баню" },
  { url: galleryChristmasTable, alt: "Праздничная сервировка" },
  { url: aframeLights, alt: "А-фрейм домик с гирляндами" },
  { url: cabinsNight, alt: "Домики ночью" },
  { url: woodenBear, alt: "Деревянный медведь" },
  { url: gallerySaunaHats, alt: "Банные шапки" },
  { url: chillZoneBar, alt: "Chill Zone бар" },
  { url: galleryBirdhouse, alt: "Кормушка для птиц" },
  { url: galleryXbox, alt: "Xbox для развлечений" },
  { url: chillZonePath, alt: "Дорожка к Chill Zone" },
];

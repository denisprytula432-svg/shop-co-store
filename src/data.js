import footImg from "./assets/foot.jpeg";
import jep from "./assets/je.jpeg";
import got from "./assets/go.avif";
import sup from "./assets/suk.jpeg";
import kurtoch from "./assets/kurta.jpeg";
import gang from "./assets/glo.jpg";
import yshi from "./assets/shapka.jpg";
import stonik from "./assets/ston.jpg";
import roshenko from "./assets/roshen.jpg";
import polo from "./assets/vashe.jpg";

export const clothes = [
  {
    id: 1,
    title: "Футболка Basic",
    category: "Футболки",
    price: 650,
    image: footImg,
    sizes: ["S", "M", "L", "XL"],
    description:
      "Базова бавовняна футболка вільного крою. Підходить для повсякденного використання.",
    characteristics: {
      material: "100% бавовна",
      color: "Білий",
      season: "Весна / літо",
      style: "Casual",
      country: "Україна",
    },
  },
  {
    id: 2,
    title: "Чорні джинси",
    category: "Штани",
    price: 1200,
    image: jep,
    sizes: ["S", "M", "L"],
    description:
      "Класичні джинси прямого крою з щільного деніму. Легко поєднуються з худі та футболками.",
    characteristics: {
      material: "100% бавовна (денім)",
      color: "Чорний",
      season: "Демісезон",
      style: "Streetwear",
      country: "Туреччина",
    },
  },
  {
    id: 3,
    title: "Худі Oversize",
    category: "Кофти",
    price: 950,
    image: got,
    sizes: ["M", "L", "XL"],
    description:
      "Тепле худі вільного крою з м'яким флісом усередині та зручним капюшоном.",
    characteristics: {
      material: "80% бавовна, 20% поліестер",
      color: "Сірий",
      season: "Осінь / зима",
      style: "Oversize",
      country: "Україна",
    },
  },
  {
    id: 4,
    title: "Літня сукня",
    category: "Сукні",
    price: 1100,
    image: sup,
    sizes: ["S", "M", "L"],
    description:
      "Легка сукня вільного силуету для спекотної погоди та міських прогулянок.",
    characteristics: {
      material: "100% віскоза",
      color: "Бежевий",
      season: "Літо",
      style: "Casual",
      country: "Україна",
    },
  },
  {
    id: 5,
    title: "Куртка Акт",
    category: "Куртки",
    price: 3800,
    image: kurtoch,
    sizes: ["M", "L", "XL"],
    description:
      "Практична куртка з вітрозахисним верхнім шаром для прохолодної погоди.",
    characteristics: {
      material: "100% поліестер",
      color: "Чорний",
      season: "Весна / осінь",
      style: "Urban",
      country: "Україна",
    },
  },
    {
    id: 6,
    title: "Трусики glo gang",
    category: "Трусікі",
    price: 300,
    image: gang,
    sizes: ["M", "L", "XL"],
    description:
      "Очінь удобніє.",
    characteristics: {
      material: "100% поліестер",
      color: "Чорний",
      season: "Весна / осінь",
      style: "Urban",
      country: "Україна",
    },
  },
    {
    id: 7,
    title: "Шапка Ушанка дуже крута",
    category: "Шапки",
    price: 1800,
    image: yshi,
    sizes: ["M", "L", "XL"],
    description:
      "Ну тут і слов не нада.",
    characteristics: {
      material: "100% поліестер",
      color: "Чорний",
      season: "Зима / осінь",
      style: "Urban",
      country: "Україна",
    },
  },
    {
    id: 8,
    title: "Стон для ровніх пацанчіків",
    category: "Зіпки",
    price: 10000,
    image: stonik,
    sizes: ["M", "L", "XL"],
    description:
      "Пульс тожє ровній.",
    characteristics: {
      material: "100% поліестер",
      color: "Чорний",
      season: "Весна / осінь",
      style: "Urban",
      country: "Україна",
    },
  },
    {
    id: 9,
    title: "Костюм для еліті",
    category: "Костюми",
    price: 131,
    image: roshenko,
    sizes: ["M", "L", "XL", "XXXL"],
    description:
      "В корманах по дві пачкі канхфет.",
    characteristics: {
      material: "100% поліестер",
      color: "Чорний",
      season: "Весна / осінь",
      style: "Urban",
      country: "Україна",
    },
  },
    {
    id: 10,
    title: "Поло ваше лого",
    category: "Поло",
    price: 500,
    image: polo,
    sizes: ["M", "L", "XL"],
    description:
      "Без матюків тікі.",
    characteristics: {
      material: "100% поліестер",
      color: "Чорний",
      season: "Весна / Літо",
      style: "Urban",
      country: "Україна",
    },
  },
];

export default clothes;
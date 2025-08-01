"use strict";
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cors_1.default)());
app.use(
  "/images",
  express_1.default.static(path_1.default.join(__dirname, "../public/images"))
);
app.get("/", (req, res) => {
  console.log(path_1.default.join(__dirname, "../public"));
  const foodData = [
    {
      name: "Boilded Egg",
      price: 10,
      text: "A simple yet nutritious boiled egg, perfect for a quick and healthy breakfast.",
      image: "/images/egg.png",
      type: "breakfast",
    },
    {
      name: "RAMEN",
      price: 25,
      text: "Warm and savory Japanese-style ramen with noodles, broth, and toppings.",
      image: "/images/ramen.png",
      type: "lunch",
    },
    {
      name: "GRILLED CHICKEN",
      price: 45,
      text: "Juicy grilled chicken breast seasoned to perfection for a satisfying dinner.",
      image: "/images/chicken.png",
      type: "dinner",
    },
    {
      name: "CAKE",
      price: 18,
      text: "Soft and fluffy cake slice, ideal for a sweet breakfast or dessert treat.",
      image: "/images/cake.png",
      type: "breakfast",
    },
    {
      name: "BURGER",
      price: 23,
      text: "A classic beef burger with lettuce, tomato, and cheese in a toasted bun.",
      image: "/images/burger.png",
      type: "lunch",
    },
    {
      name: "PANCAKE",
      price: 25,
      text: "Golden, fluffy pancakes served with syrup and butter, perfect for dinner indulgence.",
      image: "/images/pancake.png",
      type: "dinner",
    },
    // {
    //   name: "CROISSANT",
    //   price: 15,
    //   text: "Buttery and flaky French pastry, perfect for a light and elegant breakfast.",
    //   image: "/images/croissant.png",
    //   type: "breakfast",
    // },
    // {
    //   name: "SUSHI",
    //   price: 30,
    //   text: "Fresh and flavorful sushi rolls with rice, fish, and veggies — a healthy lunch option.",
    //   image: "/images/sushi.png",
    //   type: "lunch",
    // },
    // {
    //   name: "STEAK",
    //   price: 55,
    //   text: "Tender, juicy steak grilled to perfection for a hearty dinner experience.",
    //   image: "/images/steak.png",
    //   type: "dinner",
    // },
    // {
    //   name: "TOAST",
    //   price: 12,
    //   text: "Crispy toasted bread with butter or jam — a quick and simple breakfast.",
    //   image: "/images/toast.png",
    //   type: "breakfast",
    // },
    // {
    //   name: "PASTA",
    //   price: 28,
    //   text: "Creamy and delicious pasta tossed with herbs and cheese, ideal for lunch.",
    //   image: "/images/pasta.png",
    //   type: "lunch",
    // },
    // {
    //   name: "BIRYANI",
    //   price: 40,
    //   text: "Spiced rice dish with chicken or beef, a rich and filling dinner meal.",
    //   image: "/images/biryani.png",
    //   type: "dinner",
    // },
    // {
    //   name: "FRUIT SALAD",
    //   price: 20,
    //   text: "A refreshing bowl of mixed seasonal fruits, great for a light breakfast.",
    //   image: "/images/fruit-salad.png",
    //   type: "breakfast",
    // },
    // {
    //   name: "TACOS",
    //   price: 26,
    //   text: "Mexican-style tacos filled with beef, lettuce, cheese, and salsa.",
    //   image: "/images/tacos.png",
    //   type: "lunch",
    // },
    // {
    //   name: "PIZZA",
    //   price: 35,
    //   text: "Cheesy and delicious pizza with a crispy crust, perfect for a satisfying dinner.",
    //   image: "/images/pizza.png",
    //   type: "dinner",
    // },
  ];

  res.json(foodData);
});
app.listen(9000, () => {
  console.log("Server is running on port 9000");
});
//# sourceMappingURL=index.js.map

export type Product = {
  id: number;
  name: string;
  price: number;
  emoji: string;
  description: string;
  category: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    emoji: "👟",
    name: "Air Max 2024",
    price: 120,
    category: "Zapatos",
    description:
      "Comodidad extrema para el día a día. Suela de aire y diseño moderno.",
  },
  {
    id: 2,
    emoji: "🎧",
    name: "Headphones Pro",
    price: 89,
    category: "Audio",
    description:
      "Sonido envolvente con cancelación de ruido activa. Batería 30hrs.",
  },
  {
    id: 3,
    emoji: "⌚",
    name: "SmartWatch X",
    price: 199,
    category: "Wearables",
    description: "Monitoreo de salud, GPS integrado y pantalla AMOLED.",
  },
  {
    id: 4,
    emoji: "🎒",
    name: "Urban Backpack",
    price: 55,
    category: "Accesorios",
    description: "Mochila resistente al agua con puerto USB integrado.",
  },
];

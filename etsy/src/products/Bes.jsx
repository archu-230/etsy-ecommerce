import React from 'react'

const Bes = [
     {
    id: 6,
    title: "Cute Teddy Bear",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 999,
    price: 499,
    img: "./src/images/b6.webp"
  },
  {
    id: 7,
    title: "Rose Flower Bouquet",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1299,
    price: 699,
    img: "./src/images/b7.webp"
  },
  {
    id: 8,
    title: "Chocolate Gift Box",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 899,
    price: 499,
    img: "./src/images/b8.webp"
  },
  {
    id: 9,
    title: "Surprise Gift Hamper",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1499,
    price: 899,
    img: "./src/images/b9.webp"
  },
  {
    id: 10,
    title: "Personalised Photo Frame",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 799,
    price: 399,
    img: "./src/images/b10.webp"
  },
  {
    id: 11,
    title: "Luxury Perfume Set",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/b11.webp"
  },
  {
    id: 12,
    title: "Jewellery Gift Box",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 999,
    price: 549,
    img: "./src/images/b12.webp"
  },
  {
    id: 13,
    title: "Soft Toy Combo Pack",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 1199,
    price: 699,
    img: "./src/images/b13.webp"
  },
  {
    id: 14,
    title: "Birthday Decoration Kit",
    rating: "⭐⭐⭐⭐ 4.2",
    oldPrice: 899,
    price: 399,
    img: "./src/images/b14.webp"
  },
  {
    id: 15,
    title: "Romantic Love Combo",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1599,
    price: 999,
    img: "./src/images/b15.webp"
  },
  {
    id: 16,
    title: "Scented Candle Set",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 699,
    price: 299,
    img: "./src/images/b16.webp"
  },
  {
    id: 17,
    title: "Greeting Card Pack",
    rating: "⭐⭐⭐⭐ 4.1",
    oldPrice: 499,
    price: 199,
    img: "./src/images/b17.webp"
  },
  {
    id: 18,
    title: "Stylish Watch Box",
    rating: "⭐⭐⭐⭐⭐ 4.6",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/b18.webp"
  },
  {
    id: 19,
    title: "Handbag Gift Set",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 1799,
    price: 999,
    img: "./src/images/b19.webp"
  },
  {
    id: 20,
    title: "Trendy Sunglasses",
    rating: "⭐⭐⭐⭐ 4.2",
    oldPrice: 999,
    price: 499,
    img: "./src/images/b20.webp"
  },
  {
    id: 21,
    title: "Couple Gift Combo",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1499,
    price: 899,
    img: "./src/images/b21.webp"
  },
  {
    id: 22,
    title: "Decorative Night Lamp",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 1299,
    price: 699,
    img: "./src/images/b22.webp"
  },
  {
    id: 23,
    title: "Mini Surprise Box",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 799,
    price: 399,
    img: "./src/images/b23.webp"
  },
  {
    id: 24,
    title: "Premium Gift Pack",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 2499,
    price: 1499,
    img: "./src/images/b24.webp"
  },
  {
    id: 25,
    title: "Makeup Gift Kit",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1999,
    price: 1199,
    img: "./src/images/b25.webp"
  },
  {
    id: 26,
    title: "Wallet Combo Set",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 999,
    price: 549,
    img: "./src/images/b26.webp"
  },
  {
    id: 27,
    title: "Keychain Gift Set",
    rating: "⭐⭐⭐⭐ 4.2",
    oldPrice: 499,
    price: 199,
    img: "./src/images/b27.webp"
  },
  {
    id: 28,
    title: "Travel Essentials Kit",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1599,
    price: 999,
    img: "./src/images/b28.webp"
  },
  {
    id: 29,
    title: "Luxury Surprise Box",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/b29.webp"
  },
  {
    id: 30,
    title: "Custom Name Gift",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 899,
    price: 499,
    img: "./src/images/b30.webp"
  },
  {
    id: 31,
    title: "Cute Plush Toy",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 799,
    price: 399,
    img: "./src/images/b31.webp"
  },
  {
    id: 32,
    title: "Romantic Candle Box",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1299,
    price: 699,
    img: "./src/images/b32.webp"
  },
  {
    id: 33,
    title: "Festival Gift Hamper",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1799,
    price: 1099,
    img: "./src/images/b33.webp"
  },
  {
    id: 34,
    title: "Designer Jewellery Set",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/b34.webp"
  },
  {
    id: 35,
    title: "Anniversary Gift Combo",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1599,
    price: 999,
    img: "./src/images/b35.webp"
  },
  {
    id: 36,
    title: "Kids Toy Gift Pack",
    rating: "⭐⭐⭐⭐ 4.2",
    oldPrice: 999,
    price: 599,
    img: "./src/images/b36.webp"
  },
  {
    id: 37,
    title: "Photo Album Gift",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 799,
    price: 399,
    img: "./src/images/b37.webp"
  },
  {
    id: 38,
    title: "Luxury Chocolate Hamper",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1499,
    price: 899,
    img: "./src/images/b38.webp"
  },
  {
    id: 39,
    title: "Home Decor Gift",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 1299,
    price: 699,
    img: "./src/images/b39.webp"
  },
  {
    id: 40,
    title: "Stylish Handbag",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 1799,
    price: 999,
    img: "./src/images/b40.webp"
  },
  {
    id: 41,
    title: "Trendy Watch",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/b41.webp"
  },
  {
    id: 42,
    title: "Couple Photo Frame",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 899,
    price: 499,
    img: "./src/images/b42.webp"
  },
  {
    id: 43,
    title: "Mini Gift Surprise",
    rating: "⭐⭐⭐⭐ 4.2",
    oldPrice: 699,
    price: 299,
    img: "./src/images/b43.webp"
  },
  {
    id: 44,
    title: "Premium Travel Kit",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1599,
    price: 999,
    img: "./src/images/b44.webp"
  },
  {
    id: 45,
    title: "Ultimate Gift Box",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 2499,
    price: 1499,
    img: "./src/images/b45.webp"
  }
]

export default Bes
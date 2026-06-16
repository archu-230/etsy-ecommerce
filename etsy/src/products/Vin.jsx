import React from 'react'

const Vin = [
      {
    id: 6,
    title: "Vintage Wooden Clock",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 1499,
    price: 899,
    img: "./src/images/v6.webp"
  },
  {
    id: 7,
    title: "Antique Table Lamp",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v7.webp"
  },
  {
    id: 8,
    title: "Retro Wall Mirror",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 1299,
    price: 799,
    img: "./src/images/v8.avif"
  },
  {
    id: 9,
    title: "Vintage Photo Frame",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 999,
    price: 499,
    img: "./src/images/v9.avif"
  },
  {
    id: 10,
    title: "Classic Gramophone Decor",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 2999,
    price: 1999,
    img: "./src/images/v10.avif"
  },
  {
    id: 11,
    title: "Antique Wall Clock",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 1799,
    price: 999,
    img: "./src/images/v11.avif"
  },
  {
    id: 12,
    title: "Vintage Lantern",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 899,
    price: 499,
    img: "./src/images/v12.avif"
  },
  {
    id: 13,
    title: "Retro Radio Showpiece",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1499,
    price: 899,
    img: "./src/images/v13.avif"
  },
  {
    id: 14,
    title: "Old Style Telephone Decor",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v14.avif"
  },
  {
    id: 15,
    title: "Vintage Wooden Shelf",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 2499,
    price: 1499,
    img: "./src/images/v15.avif"
  },
  {
    id: 16,
    title: "Antique Jewelry Box",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 1299,
    price: 699,
    img: "./src/images/v16.avif"
  },
  {
    id: 17,
    title: "Classic Metal Vase",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 999,
    price: 599,
    img: "./src/images/v17.webp"
  },
  {
    id: 18,
    title: "Vintage Wall Art",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v18.avif"
  },
  {
    id: 19,
    title: "Retro Wooden Chair",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 2999,
    price: 1999,
    img: "./src/images/v19.avif"
  },
  {
    id: 20,
    title: "Antique Table Decor",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 899,
    price: 499,
    img: "./src/images/v20.avif"
  },
  {
    id: 21,
    title: "Vintage Candle Holder",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 799,
    price: 399,
    img: "./src/images/v21.avif"
  },
  {
    id: 22,
    title: "Classic Wooden Box",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 1199,
    price: 699,
    img: "./src/images/v22.avif"
  },
  {
    id: 23,
    title: "Retro Decorative Plate",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 999,
    price: 599,
    img: "./src/images/v23.avif"
  },
  {
    id: 24,
    title: "Vintage Desk Organizer",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 1299,
    price: 799,
    img: "./src/images/v24.avif"
  },
  {
    id: 25,
    title: "Old Map Wall Art",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1499,
    price: 999,
    img: "./src/images/v25.avif"
  },
  {
    id: 26,
    title: "Antique Wall Hanging",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 899,
    price: 499,
    img: "./src/images/v26.avif"
  },
  {
    id: 27,
    title: "Vintage Style Clock",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 1799,
    price: 1099,
    img: "./src/images/v27.avif"
  },
  {
    id: 28,
    title: "Retro Table Clock",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1299,
    price: 799,
    img: "./src/images/v48.webp"
  },
  {
    id: 29,
    title: "Vintage Wall Shelf",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v29.avif"
  },
  {
    id: 30,
    title: "Antique Frame Set",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 1499,
    price: 899,
    img: "./src/images/v30.avif"
  },
  {
    id: 31,
    title: "Classic Wooden Decor",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 2499,
    price: 1599,
    img: "./src/images/v31.avif"
  },
  {
    id: 32,
    title: "Vintage Art Piece",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v32.avif"
  },

  // WEBP IMAGES
  {
    id: 33,
    title: "Retro Wall Clock",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1499,
    price: 899,
    img: "./src/images/v33.webp"
  },
  {
    id: 34,
    title: "Antique Decor Vase",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 999,
    price: 599,
    img: "./src/images/v34.webp"
  },
  {
    id: 35,
    title: "Vintage Table Lamp",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v35.webp"
  },
  {
    id: 36,
    title: "Retro Wooden Frame",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 899,
    price: 499,
    img: "./src/images/v36.webp"
  },
  {
    id: 37,
    title: "Classic Wall Decor",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1799,
    price: 1199,
    img: "./src/images/v37.webp"
  },
  {
    id: 38,
    title: "Vintage Lantern Light",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 999,
    price: 599,
    img: "./src/images/v38.webp"
  },
  {
    id: 39,
    title: "Retro Style Shelf",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 2499,
    price: 1599,
    img: "./src/images/v39.webp"
  },
  {
    id: 40,
    title: "Antique Table Clock",
    rating: "⭐⭐⭐⭐ 4.4",
    oldPrice: 1299,
    price: 799,
    img: "./src/images/v40.webp"
  },
  {
    id: 41,
    title: "Vintage Hanging Lamp",
    rating: "⭐⭐⭐⭐⭐ 4.7",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v41.webp"
  },
  {
    id: 42,
    title: "Classic Wooden Tray",
    rating: "⭐⭐⭐⭐ 4.5",
    oldPrice: 899,
    price: 499,
    img: "./src/images/v42.webp"
  },
  {
    id: 43,
    title: "Retro Wall Piece",
    rating: "⭐⭐⭐⭐⭐ 4.9",
    oldPrice: 1599,
    price: 999,
    img: "./src/images/v43.webp"
  },
  {
    id: 44,
    title: "Antique Decorative Set",
    rating: "⭐⭐⭐⭐ 4.3",
    oldPrice: 1299,
    price: 799,
    img: "./src/images/v47.webp"
  },
  {
    id: 45,
    title: "Vintage Mirror Frame",
    rating: "⭐⭐⭐⭐⭐ 4.8",
    oldPrice: 1999,
    price: 1299,
    img: "./src/images/v45.webp"
  },



]
export default Vin
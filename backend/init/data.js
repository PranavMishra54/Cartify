const sampleProducts = [
  {
    title: "Classic Comfort Fit Joggers",
    price: 500,
    description:
      "Discover the perfect blend of style and comfort with these joggers.",
    images: [
      "https://i.imgur.com/QkIa5tT.jpeg"
    ],
    category: {
      name: "Clothes",
    },
    rating: {
      rate: 4.5,
      count: 120,
    },
    stock: 50,
  },

  {
    title: "Classic Navy Blue Baseball Cap",
    price: 100,
    description:
      "Step out in style with this sleek navy blue baseball cap.",
    images: [
      "https://i.imgur.com/R3iobJA.jpeg"
    ],
    category: {
      name: "Accessories",
    },
    rating: {
      rate: 4.2,
      count: 80,
    },
    stock: 30,
  },

  {
    title: "Classic White Crew Neck T-Shirt",
    price: 390,
    description:
      "Elevate your basics with this versatile white crew neck t-shirt.",
    images: [
      "https://i.imgur.com/axsyGpD.jpeg"
    ],
    category: {
      name: "Clothes",
    },
    rating: {
      rate: 4.7,
      count: 200,
    },
    stock: 70,
  },

  {
    title: "Sleek Wireless Computer Mouse",
    price: 400,
    description:
      "Experience smooth and precise navigation with this wireless mouse.",
    images: [
      "https://i.imgur.com/ZANVnHE.jpeg"
    ],
    category: {
      name: "Electronics",
    },
    rating: {
      rate: 4.3,
      count: 95,
    },
    stock: 100,
  },

  {
    title: "Modern Ergonomic Office Chair",
    price: 7100,
    description:
      "Elevate your office space with this sleek ergonomic office chair.",
    images: [
      "https://i.imgur.com/Qphac99.jpeg"
    ],
    category: {
      name: "Furniture",
    },
    rating: {
      rate: 4.6,
      count: 65,
    },
    stock: 15,
  },
];

module.exports = { data: sampleProducts };
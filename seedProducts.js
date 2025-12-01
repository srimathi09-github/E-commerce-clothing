import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Classic White T-Shirt",
    description: "Soft cotton T-shirt for daily wear",
    price: 499,
    image: "https://picsum.photos/200?random=1",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 50,
  },
  {
    name: "Blue Denim Jacket",
    description: "Trendy denim jacket for all seasons",
    price: 1999,
    image: "https://picsum.photos/200?random=2",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 20,
  },
  {
    name: "Red Hoodie",
    description: "Warm fleece hoodie with front pockets",
    price: 1299,
    image: "https://picsum.photos/200?random=3",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 35,
  },
  {
    name: "Cotton Kurti",
    description: "Comfortable cotton kurti with modern design",
    price: 899,
    image: "https://picsum.photos/200?random=4",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 40,
  },
  {
    name: "Kids Sweatshirt",
    description: "Soft and cozy sweatshirt for kids",
    price: 699,
    image: "https://picsum.photos/200?random=5",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 25,
  },
  {
    name: "Black Jeans",
    description: "Slim-fit black jeans with stretch fabric",
    price: 1499,
    image: "https://picsum.photos/200?random=6",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 30,
  },
  {
    name: "Floral Dress",
    description: "Beautiful floral dress with smooth fabric",
    price: 1599,
    image: "https://picsum.photos/200?random=7",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 18,
  },
  {
    name: "Kids Shorts",
    description: "Comfortable cotton shorts",
    price: 399,
    image: "https://picsum.photos/200?random=8",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 60,
  },
  {
    name: "Sports T-Shirt",
    description: "Quick dry sports T-shirt for workouts",
    price: 599,
    image: "https://picsum.photos/200?random=9",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 45,
  },
  {
    name: "Winter Sweater",
    description: "Woolen sweater for cold weather",
    price: 1299,
    image: "https://picsum.photos/200?random=10",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 20,
  },
  {
    name: "Kids Printed T-Shirt",
    description: "Cartoon printed T-shirt",
    price: 299,
    image: "https://picsum.photos/200?random=11",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 70,
  },
  {
    name: "Grey Hoodie",
    description: "Soft hoodie with adjustable hood",
    price: 1199,
    image: "https://picsum.photos/200?random=12",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 25,
  },
  {
    name: "Black Leggings",
    description: "High-stretch leggings for daily wear",
    price: 499,
    image: "https://picsum.photos/200?random=13",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 55,
  },
  {
    name: "Kids Pajama Set",
    description: "Soft nightwear for kids",
    price: 799,
    image: "https://picsum.photos/200?random=14",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 30,
  },
  {
    name: "Leather Jacket",
    description: "Premium faux leather biker jacket",
    price: 2499,
    image: "https://picsum.photos/200?random=15",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 12,
  },
  {
    name: "Maxi Dress",
    description: "Elegant maxi dress for special occasions",
    price: 1799,
    image: "https://picsum.photos/200?random=16",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 15,
  },
  {
    name: "Kids Raincoat",
    description: "Waterproof raincoat for kids",
    price: 999,
    image: "https://picsum.photos/200?random=17",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 40,
  },
  {
    name: "Formal Shirt",
    description: "Classic fit formal shirt",
    price: 899,
    image: "https://picsum.photos/200?random=18",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 30,
  },
  {
    name: "Party Top",
    description: "Trendy party-wear top",
    price: 699,
    image: "https://picsum.photos/200?random=19",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 22,
  },
  {
    name: "Kids Denim Jeans",
    description: "Comfortable denim jeans for kids",
    price: 899,
    image: "https://picsum.photos/200?random=20",
    category: "Kids",
    sizes: ["S", "M", "L"],
    stock: 35,
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to database");

    await Product.deleteMany();
    console.log("Old products removed");

    await Product.insertMany(products);
    console.log("Products seeded successfully");

    process.exit();
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();

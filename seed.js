const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
dotenv.config();

const User = require("./models/User");
const Food = require("./models/Food");
const Restaurant = require("./models/Restaurant");

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB...");

  await User.deleteMany();
  await Food.deleteMany();
  await Restaurant.deleteMany();

  // Users
  const adminPass = await bcrypt.hash("admin123", 10);
  await User.create({ name: "Admin", email: "admin@food.com", password: adminPass, role: "admin" });
  const custPass = await bcrypt.hash("user123", 10);
  await User.create({ name: "John Doe", email: "john@example.com", password: custPass, role: "customer" });

  // ── RESTAURANTS ──────────────────────────────────────────────────────────────
  const restaurants = await Restaurant.insertMany([
    {
      name: "Palamuru Grills",
      description: "Authentic Telangana & Andhra grills, biryanis and Hyderabadi dum specialities. A Warangal hidden gem since 2013.",
      cuisine: "Telangana / Andhra",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
      rating: 4.1,
      deliveryTime: "30-45 min",
      address: "4th Floor, Orugallu Complex, Subedari, Warangal - 506001",
      minOrder: 200,
    },
    {
      name: "Heeralal",
      description: "Warangal's beloved sweet house — traditional Indian mithai, fresh sweets and gift boxes since decades.",
      cuisine: "Desserts & Sweets",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
      rating: 4.2,
      deliveryTime: "15-25 min",
      address: "H No 5-9-57, Opp Public Garden, Lashkar Bazar, Hanamkonda, Warangal - 506001",
      minOrder: 80,
    },
    {
      name: "Andhra Ruchulu",
      description: "Pure Andhra home-style cooking — spicy curries, rich gravies and classic rice meals cooked with love.",
      cuisine: "Andhra",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
      rating: 4.3,
      deliveryTime: "25-35 min",
      address: "Hanamkonda, Warangal, Telangana",
      minOrder: 150,
    },
    {
      name: "By The Brew",
      description: "Warangal's chill-out café — specialty coffees, cold brews, light bites and a cosy vibe for work or hangouts.",
      cuisine: "Café",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
      rating: 4.4,
      deliveryTime: "20-30 min",
      address: "Subedari, Hanamkonda, Warangal, Telangana",
      minOrder: 100,
    },
    {
      name: "Little Monkey",
      description: "Coffee & more — one of Warangal's top-rated cafés, known for great brews, fresh sandwiches and good music.",
      cuisine: "Café",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
      rating: 4.0,
      deliveryTime: "20-30 min",
      address: "Opp Haritha Kakatiya Hotel, Hanamkonda, Warangal",
      minOrder: 99,
    },
    {
      name: "Swagath",
      description: "Popular Warangal dessert parlour known for rich ice creams, sundaes, fruit bowls and traditional Indian sweets.",
      cuisine: "Desserts & Ice Cream",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80",
      rating: 4.3,
      deliveryTime: "15-20 min",
      address: "Hanamkonda, Warangal, Telangana",
      minOrder: 60,
    },
    {
      name: "Madhurai Tiffins",
      description: "Crispy dosas, fluffy idlis and Chettinad-style South Indian breakfast served fresh all morning and evening.",
      cuisine: "South Indian",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80",
      rating: 4.2,
      deliveryTime: "20-30 min",
      address: "Warangal, Telangana",
      minOrder: 80,
    },
    {
      name: "Pista House",
      description: "Famous for Hyderabadi Haleem, biryanis and royal Mughlai cuisine — a legendary name in Telangana food culture.",
      cuisine: "Hyderabadi / Mughlai",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80",
      rating: 4.5,
      deliveryTime: "30-40 min",
      address: "Warangal, Telangana",
      minOrder: 180,
    },
    {
      name: "Surabhi Hotel",
      description: "Classic Warangal tiffin centre — wholesome idli, vada, upma and freshly made chutneys since morning.",
      cuisine: "Tiffins / Breakfast",
      image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=600&q=80",
      rating: 4.1,
      deliveryTime: "15-25 min",
      address: "Near Surabhi Food Court, Nakkala Gutta, Hanamkonda, Warangal - 506001",
      minOrder: 60,
    },
  ]);

  const [palamuru, heeralal, andhraRuchulu, byTheBrew, littleMonkey, swagath, madhurai, pistaHouse, surabhi] = restaurants;

  // ── FOOD ITEMS ────────────────────────────────────────────────────────────────
  await Food.insertMany([

    // ── Palamuru Grills ──
    {
      name: "Grilled Fish",
      description: "River Rohu marinated with Palamuru special masala and pan-grilled to perfection",
      price: 320, category: "Starters", rating: 4.7,
      restaurant: palamuru._id,
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80",
    },
    {
      name: "Chicken Biryani",
      description: "Aromatic Hyderabadi dum biryani with tender chicken and whole spices",
      price: 280, category: "Biryani", rating: 4.8,
      restaurant: palamuru._id,
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    },
    {
      name: "Natu Kodi Fry",
      description: "Country chicken dry fry cooked in Telangana-style masala — a house speciality",
      price: 360, category: "Main Course", rating: 4.6,
      restaurant: palamuru._id,
      image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&q=80",
    },
    {
      name: "Paya Soup",
      description: "Slow-cooked goat trotter soup with aromatic spices — the best in Warangal",
      price: 180, category: "Starters", rating: 4.8,
      restaurant: palamuru._id,
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
    },

    // ── Heeralal ──
    {
      name: "Kaju Katli",
      description: "Premium cashew fudge with a thin silver varq — Heeralal's all-time bestseller",
      price: 60, category: "Desserts", rating: 4.7,
      restaurant: heeralal._id,
      image: "https://images.unsplash.com/photo-1666397659839-7c8bedd29b49?w=400&q=80",
    },
    {
      name: "Gulab Jamun",
      description: "Soft khoya balls soaked in rose-flavoured sugar syrup, served warm",
      price: 40, category: "Desserts", rating: 4.6,
      restaurant: heeralal._id,
      image: "https://images.unsplash.com/photo-1666397659839-7c8bedd29b49?w=400&q=80",
    },
    {
      name: "Mango Burfi",
      description: "Fresh mango pulp set into melt-in-the-mouth burfi pieces",
      price: 50, category: "Desserts", rating: 4.4,
      restaurant: heeralal._id,
      image: "https://images.unsplash.com/photo-1605197161470-5d2a9af04e22?w=400&q=80",
    },

    // ── Andhra Ruchulu ──
    {
      name: "Gongura Mutton",
      description: "Tender mutton cooked in tangy Gongura (sorrel) leaves — a true Andhra classic",
      price: 320, category: "Main Course", rating: 4.7,
      restaurant: andhraRuchulu._id,
      image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80",
    },
    {
      name: "Pesarattu",
      description: "Crispy green moong dosa with ginger chutney — a classic Andhra breakfast",
      price: 80, category: "Starters", rating: 4.5,
      restaurant: andhraRuchulu._id,
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80",
    },
    {
      name: "Royyala Iguru",
      description: "Prawn curry cooked Andhra-style with green chilli and coconut masala",
      price: 280, category: "Main Course", rating: 4.6,
      restaurant: andhraRuchulu._id,
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80",
    },

    // ── By The Brew ──
    {
      name: "Cold Brew Coffee",
      description: "Smooth 18-hour cold-steeped coffee served over ice — strong, silky and refreshing",
      price: 180, category: "Beverages", rating: 4.6,
      restaurant: byTheBrew._id,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    },
    {
      name: "Avocado Toast",
      description: "Smashed avocado on sourdough with chilli flakes and cherry tomatoes",
      price: 220, category: "Snacks", rating: 4.4,
      restaurant: byTheBrew._id,
      image: "https://images.unsplash.com/photo-1603046891726-36bfd957e0bf?w=400&q=80",
    },
    {
      name: "Cappuccino",
      description: "Velvety espresso with steamed milk foam — made with single-origin beans",
      price: 120, category: "Beverages", rating: 4.5,
      restaurant: byTheBrew._id,
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
    },

    // ── Little Monkey ──
    {
      name: "Banana Nutella Waffle",
      description: "Crispy Belgian waffle loaded with Nutella and fresh banana slices",
      price: 180, category: "Desserts", rating: 4.5,
      restaurant: littleMonkey._id,
      image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80",
    },
    {
      name: "Iced Mocha",
      description: "Espresso blended with chocolate sauce and chilled milk over ice",
      price: 160, category: "Beverages", rating: 4.4,
      restaurant: littleMonkey._id,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    },
    {
      name: "Club Sandwich",
      description: "Triple-decker sandwich with grilled chicken, cheese, lettuce and tomato",
      price: 200, category: "Snacks", rating: 4.3,
      restaurant: littleMonkey._id,
      image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&q=80",
    },

    // ── Swagath ──
    {
      name: "Mango Sundae",
      description: "Fresh mango ice cream layers topped with mango pulp and dry fruits",
      price: 120, category: "Desserts", rating: 4.5,
      restaurant: swagath._id,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80",
    },
    {
      name: "Falooda",
      description: "Chilled rose-milk dessert drink with basil seeds, vermicelli and ice cream",
      price: 100, category: "Beverages", rating: 4.4,
      restaurant: swagath._id,
      image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&q=80",
    },
    {
      name: "Chocolate Brownie",
      description: "Warm fudgy brownie served with a scoop of vanilla ice cream",
      price: 130, category: "Desserts", rating: 4.6,
      restaurant: swagath._id,
      image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&q=80",
    },

    // ── Madhurai Tiffins ──
    {
      name: "Masala Dosa",
      description: "Crispy rice crepe filled with spiced potato masala, with sambar and chutneys",
      price: 80, category: "Starters", rating: 4.6,
      restaurant: madhurai._id,
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80",
    },
    {
      name: "Idli Sambar (4 pcs)",
      description: "Soft steamed rice cakes served with tangy sambar and coconut chutney",
      price: 60, category: "Starters", rating: 4.4,
      restaurant: madhurai._id,
      image: "https://images.unsplash.com/photo-1567188544813-cc03465b4fa8?w=400&q=80",
    },
    {
      name: "Medu Vada",
      description: "Crispy fried lentil doughnuts served with coconut chutney and sambar",
      price: 50, category: "Snacks", rating: 4.3,
      restaurant: madhurai._id,
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80",
    },

    // ── Pista House ──
    {
      name: "Haleem",
      description: "Slow-cooked wheat and mutton porridge with caramelised onions — Pista House's legendary dish",
      price: 200, category: "Main Course", rating: 4.8,
      restaurant: pistaHouse._id,
      image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80",
    },
    {
      name: "Mutton Biryani",
      description: "Royal dum biryani with tender mutton, saffron and fried onions — cooked the Hyderabadi way",
      price: 350, category: "Biryani", rating: 4.7,
      restaurant: pistaHouse._id,
      image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&q=80",
    },
    {
      name: "Double Ka Meetha",
      description: "Hyderabadi bread pudding soaked in saffron milk with dry fruits and khoya",
      price: 120, category: "Desserts", rating: 4.5,
      restaurant: pistaHouse._id,
      image: "https://images.unsplash.com/photo-1605197161470-5d2a9af04e22?w=400&q=80",
    },

    // ── Surabhi Hotel ──
    {
      name: "Idli Vada Combo",
      description: "2 soft idlis and 1 crispy vada with sambar and 3 chutneys — a Surabhi classic",
      price: 55, category: "Starters", rating: 4.3,
      restaurant: surabhi._id,
      image: "https://images.unsplash.com/photo-1567188544813-cc03465b4fa8?w=400&q=80",
    },
    {
      name: "Upma",
      description: "Soft and fluffy rava upma tempered with mustard, curry leaves and vegetables",
      price: 45, category: "Starters", rating: 4.1,
      restaurant: surabhi._id,
      image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=400&q=80",
    },
    {
      name: "Filter Coffee",
      description: "Strong South Indian filter coffee with thick decoction and frothy milk",
      price: 30, category: "Beverages", rating: 4.5,
      restaurant: surabhi._id,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    },
  ]);

  console.log("✅ Warangal restaurants + food items seeded successfully!");
  console.log("Admin Login -> Email: admin@food.com | Password: admin123");
  console.log("User Login  -> Email: john@example.com | Password: user123");
  mongoose.disconnect();
};

seedData().catch(console.error);

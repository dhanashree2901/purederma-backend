const express = require("express");
const Product = require("../models/Product");

const router = express.Router();


// ==========================
// GET ALL PRODUCTS
// ==========================
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// ==========================
// GET SINGLE PRODUCT
// ==========================
router.get("/:id", async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if(!product){
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});


// ==========================
// ADD ALL PRODUCTS
// ==========================
router.post("/seed", async (req, res) => {
  try {

    await Product.deleteMany(); // Clear old products first

    const sampleProducts = [

      // OILY SKIN
      { name:"Oil Control Cleanser", price:499, skinType:"Oily Skin", image:"assets/images/products/oil-control-cleanser.jpg", description:"Removes excess oil and prevents breakouts." },
      { name:"Niacinamide Serum 10%", price:699, skinType:"Oily Skin", image:"assets/images/products/niacinamide-serum.jpg", description:"Controls oil and minimizes pores." },
      { name:"Salicylic Acid Serum", price:749, skinType:"Oily Skin", image:"assets/images/products/salicylic-serum.jpg", description:"Targets acne and unclogs pores." },
      { name:"Oil-Free Gel Moisturizer", price:599, skinType:"Oily Skin", image:"assets/images/products/oilfree-gel-moisturizer.jpg", description:"Lightweight hydration for oily skin." },
      { name:"Matte Finish Sunscreen SPF 50", price:549, skinType:"Oily Skin", image:"assets/images/products/matte-sunscreen.jpg", description:"Non-greasy sun protection." },

      // DRY SKIN
      { name:"Hydrating Cream Cleanser", price:549, skinType:"Dry Skin", image:"assets/images/products/hydrating-cream-cleanser.jpg", description:"Gentle cleanser for dry skin." },
      { name:"Hyaluronic Acid Serum", price:749, skinType:"Dry Skin", image:"assets/images/products/hyaluronic-serum.jpg", description:"Deep hydration boost." },
      { name:"Ceramide Moisturizer", price:699, skinType:"Dry Skin", image:"assets/images/products/ceramide-moisturizer.jpg", description:"Repairs skin barrier." },
      { name:"Deep Nourish Night Cream", price:799, skinType:"Dry Skin", image:"assets/images/products/night-cream.jpg", description:"Intense overnight nourishment." },
      { name:"Hydra Boost Sunscreen SPF 50", price:599, skinType:"Dry Skin", image:"assets/images/products/hydra-sunscreen.jpg", description:"Moisturizing sun protection." },

      // NORMAL SKIN
      { name:"Gentle Daily Cleanser", price:499, skinType:"Normal Skin", image:"assets/images/products/gentle-cleanser.jpg", description:"Perfect daily cleanser." },
      { name:"Vitamin C Glow Serum", price:799, skinType:"Normal Skin", image:"assets/images/products/vitamin-c-serum.jpg", description:"Brightens and evens skin tone." },
      { name:"Balancing Moisturizer", price:649, skinType:"Normal Skin", image:"assets/images/products/balancing-moisturizer.jpg", description:"Maintains skin balance." },
      { name:"Radiance Night Cream", price:749, skinType:"Normal Skin", image:"assets/images/products/radiance-night-cream.jpg", description:"Enhances overnight glow." },
      { name:"Daily Defense Sunscreen SPF 50", price:549, skinType:"Normal Skin", image:"assets/images/products/daily-defense-sunscreen.jpg", description:"Daily sun protection." },

      // SENSITIVE SKIN
      { name:"Soothing Aloe Cleanser", price:549, skinType:"Sensitive Skin", image:"assets/images/products/aloe-cleanser.jpg", description:"Calms sensitive skin." },
      { name:"Centella Repair Serum", price:799, skinType:"Sensitive Skin", image:"assets/images/products/centella-serum.jpg", description:"Reduces redness and irritation." },
      { name:"Barrier Repair Cream", price:699, skinType:"Sensitive Skin", image:"assets/images/products/barrier-repair-cream.jpg", description:"Strengthens skin barrier." },
      { name:"Calming Face Mist", price:499, skinType:"Sensitive Skin", image:"assets/images/products/face-mist.jpg", description:"Instant soothing hydration." },

      // CONCERN BASED
      { name:"Acne Control Spot Treatment", price:449, skinType:"All", image:"assets/images/products/acne-spot-treatment.jpg", description:"Targets active acne." },
      { name:"Dark Spot Corrector Serum", price:899, skinType:"All", image:"assets/images/products/dark-spot-serum.jpg", description:"Reduces pigmentation." },
      { name:"Under Eye Brightening Cream", price:699, skinType:"All", image:"assets/images/products/eye-brightening-cream.jpg", description:"Brightens under-eye area." },

      // UNIVERSAL
      { name:"SPF 50 Sunscreen", price:549, skinType:"All", image:"assets/images/products/spf50-sunscreen.jpg", description:"Broad spectrum protection." },
      { name:"Lip Hydration Balm", price:199, skinType:"All", image:"assets/images/products/lip-balm.jpg", description:"Keeps lips soft and hydrated." }

    ];

    await Product.insertMany(sampleProducts);

    res.status(201).json({ message: "All 24 products inserted successfully ✅" });

  } catch (error) {
    res.status(500).json({ message: "Error inserting products", error });
  }
});

module.exports = router;
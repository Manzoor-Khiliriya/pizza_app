import Product from "../models/Product.js";

// GET PRODUCTS (OPTIONAL CATEGORY FILTER)
export const getProducts = async (req, res) => {
  try {
    const { category } = req.query;

    const filter = category ? { category } : {};

    const products = await Product.find(filter)
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch products",
      error: error.message
    });
  }
};

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const { name, image, price, oldPrice, category } = req.body;

    if (!name || !image || !price || !category) {
      return res.status(400).json({
        message: "Name, image, price and category are required"
      });
    }

    const product = await Product.create({
      name,
      image,
      price,
      oldPrice,
      category
    });

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create product",
      error: error.message
    });
  }
};

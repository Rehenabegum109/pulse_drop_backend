const prisma = require("../../prisma/prisma");



const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to get products" });
  }
};


const createProduct = async (req, res) => {
  try {
    const { title, image, stock } = req.body;

    const product = await prisma.product.create({
      data: {
        title,
        image,
        stock: Number(stock),
      },
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product" });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to get product" });
  }
};

module.exports = {
  getProducts,
  createProduct,
  getProductById
};
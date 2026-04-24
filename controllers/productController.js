import { products } from "../data/productData.js";

export const getAllProducts = (req, res) => {
  try {
    res.status(200).json({ succes: true, message: "Success !", products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something Wrong !" });
  }
};

export const createProduct = (req, res) => {
  try {
    const newProductData = req.body;
    if (!newProductData.title || !newProductData.price) {
      return res
        .status(400)
        .json({ success: false, message: "Check your data !" });
    }
    const newId = products.length + 1;
    products.push({
      id: newId,
      title: newProductData.title,
      price: newProductData.price,
    });
    res.status(201).json({
      success: true,
      message: "product created successfuly!",
      newProduct: {
        id: newId,
        title: newProductData.title,
        price: newProductData.price,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something Wrong !" });
  }
};

export const getProductById = (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const product = products.find((product) => product.id === productId);
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found !" });
    }
    res
      .status(200)
      .json({ success: true, message: "Product found successfully!", product });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something Wrong !" });
  }
};

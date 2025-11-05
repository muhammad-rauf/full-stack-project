import express from "express";
import { createProductController, deleteProductController, getProductsController, productDetailsController, updateProductController } from "../controllers/productController.js";
const productRouter = express.Router();

productRouter.post("/create-product", createProductController)
productRouter.get("/get-all-products", getProductsController)
productRouter.put("/update-product/:id", updateProductController)
productRouter.delete("/delete-product/:id", deleteProductController)
productRouter.get("/product-detail/:id", productDetailsController)
export default productRouter
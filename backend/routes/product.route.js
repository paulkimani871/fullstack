import express from "express"
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "../controllers/product.controller.js"

export const router = express.Router()

router.post("/",createProduct)

router.get("/:id",getProduct)

router.get("/",getProducts)

router.put("/:id",updateProduct)

router.delete("/:id", deleteProduct)
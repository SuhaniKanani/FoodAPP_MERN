import express from "express";
import { addTOCart, removeFromCart, getCart } from "../Controllers/CartController.js";
import authMiddleware from "../Middlewares/auth.js";


const cartRouter = express.Router();

cartRouter.post("/add", authMiddleware, addTOCart);
cartRouter.post("/remove", authMiddleware, removeFromCart);
cartRouter.post("/get", authMiddleware, getCart);

export default cartRouter;
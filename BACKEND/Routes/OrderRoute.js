import express from "express";
import authMiddleware from "../Middlewares/auth.js";
import { listOrders, placeOrder, updateStatus, usersOrder, verifyOrder } from "../Controllers/OrderController.js";


const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.post("/verify", verifyOrder);
orderRouter.post("/usersOrder",authMiddleware, usersOrder);
orderRouter.get("/listOrder", listOrders);
orderRouter.post("/updateStatus", updateStatus);


export default orderRouter;
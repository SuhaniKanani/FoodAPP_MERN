import express from "express";
import cors from "cors";
import { connectDB } from "./Config/db.js";
import foodRouter from "./Routes/FoodRoute.js";
import userRouter from "./Routes/UserRoute.js";
import 'dotenv/config.js'
import cartRouter from "./Routes/CartRoute.js";
import orderRouter from "./Routes/OrderRoute.js";

// app config
const app = express();
const port = process.env.PORT || 4000;


//middleware
app.use(express.json());
app.use(cors());

//db connection
connectDB();

//api endpoints
app.use("/api/food", foodRouter);
app.use("/images", express.static('Uploads'));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
    res.send("API Working!!!")
})

app.listen(port, () => {
    console.log(`Server Started on http://localhost:${port}`);
})

//mongodb+srv://kananisuhani2509_db_user:dbatlas_2509@cluster0.ywcipe7.mongodb.net/?
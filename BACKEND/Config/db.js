
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://kananisuhani2509_db_user:dbatlas_2509@cluster0.ywcipe7.mongodb.net/FoodApp"
        );
        console.log("DB connected!!!");
    } catch (error) {
        console.log("DB connection error:", error);
    }
};

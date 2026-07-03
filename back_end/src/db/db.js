import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URL).then(() => {
        console.log("Database is Connected");
    }).catch((err)=>{
        console.log("Error Connecting To Db");
        process.exist(1);
    });
}
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { connectDB } from "./src/db/db.js";
import dns from "dns";
import router from "./src/routes/index.js";
import cookieParser from "cookie-parser";
import cors from "cors";


const app = express();

// ======================================
// CORS
// ======================================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());




// ---------------------------------------------
// API Prefix
// ---------------------------------------------

app.use("/api/", router);

const PORT = process.env.PORT || 5500;
// DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);
connectDB();


app.listen(PORT, () => {
  console.log("Server is Runing On PORT", PORT);
});
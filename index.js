import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose";
import route from "./routes/taskRoute.js";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json())
dotenv.config();


const PORT =  process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL)
.then((res) => {
    console.log("DB connected successfully.")
})
.catch((err) => {
    console.log("Error:"+err);
})

app.listen(PORT, ()=>{
    console.log(`App is running on ${PORT}`);
})

app.use("/api",route);


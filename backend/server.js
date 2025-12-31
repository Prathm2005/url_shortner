import express from "express"
import mongoose from "mongoose";
import dotenv from "dotenv"
import cors from "cors"
import url from './routes/url.js'
dotenv.config();


const app=express();
app.use(express.json());


app.use(cors({
    origin:process.env.FRONTEND_URL,
}));


app.use("/",url)


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("DB Connected");
    app.listen(8000,()=>{
        console.log(`Server runnig at 8000`);
    });
})
.catch((err)=>{
    console.log("Error occured in DB connection",err);
});

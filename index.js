import express from "express";
import dotenv from "dotenv";
import Connection from "./db/conn.js";
const app = express()
import productRouter from "./routes/productRoutes.js";
dotenv.config();
app.use(express.json())

Connection()

app.use("/api/v1/products", productRouter)
const port = process.env.PORT;
app.listen(port, ()=>{
    console.log(`listening on port ${port}`);
})

// http://localhost:3000/api/v1/products/create-product
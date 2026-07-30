import express from "express"
import cors from 'cors'
import 'dotenv/config'

import cookieParser from 'cookie-parser'
import morgan from "morgan"
import connectToDb from "./config/database.js"
import connectCloudinary from "./config/cloudinary.js"
import userRouter from "./routes/userRoute.js"
import productRouter from "./routes/productRoute.js"
import cartRouter from "./routes/cartRoutes.js"
import orderRouter from "./routes/orderRoutes.js"

// App config
const app = express()
const port = process.env.PORT || 4000

connectToDb()
connectCloudinary()

//middleware
app.use(express.json())
app.use(cookieParser())
app.use(morgan("dev"))

app.use(cors())




//api end points
app.use("/api/user",userRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)


app.get("/",(req,res)=>{
    res.send('Hello api is working')
})


app.listen(port, ()=>{ 
    console.log(`server is running on port ${port}`)
})

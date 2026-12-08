import express  from "express"
import dotenv from "dotenv"
import helmet  from "helmet"
import morgan from "morgan"
import mongoose from "mongoose"
import cors from "cors"

import { router as productRouter } from "./routes/product.route.js"
dotenv .config()
const app = express()
const PORT = process.env.PORT || 5000

// middlewares 
app.use(cors("*"))
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(helmet())
app.use (morgan("dev"))

app.use("/api/v1/products",productRouter)


app.get("/",(req,res)=>{
    res.json({
        message:"welcome to mongoDb with express"
    })
})

export default async function handler(req,res){
    try {

        if(mongoose.connection.readystate !==1){
            await mongoose.connect(process.env.MONGO_URL)
                return app(req,res)
            
        }
        
    } catch (error) {
        return res.status(500).json({

            success:false,
            message:error.message || "failed to connect to database"
        })
        
    }
}

// mongoose.connect(process.env.MONGO_URI).then(()=>{

//     console.log("connected to database");
// return app
// //     app.listen (PORT,()=>{
// //     console.log(`server is running on http://localhost:${PORT}`)
// // })
    
// }).catch((error)=>{

//     console.error(error.message || "Failed to connect to database");
    
// })

// export default app
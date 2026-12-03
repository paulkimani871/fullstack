import { Product } from "../models/product.model.js"

export  const createProduct = async(req,res)=>{
try {
    const {name,price,quantity} = req.body
    const product = await Product.create ({name,price,quantity})

    res.status(200).json ({
        success : true,
        message : "product craeted successfully",
        product 
    })
    
} catch (error) {
    res.status(400).json({

        success:false,
        message:error.message || "failed to create product"



    })
}
}

export const getProduct = async (req,res)=>{

const {id} = req.params


    try {
        const product = await  Product.findById(id)


        if(!product){
           return  res.status(404).json({

                success:false,
                message: "product not found"
            })
        }
  res.status(200).json ({
        succes : true,
        message : "Fetched product successfully",
        product 
    })
        
    } catch (error) {
        res.status(400).json({

        success:false,
        message:error.message || "failed to get product"


    })


        
    }
}

export const getProducts = async (req,res) =>{

    try {
        const products = await Product.find({}).sort({updatedAt:-1})

         res.status(200).json ({
        succes : true,
        message : "Fetched products successfully",
        products 
    })
        
    } catch (error) {
         res.status(400).json({

        success:false,
        message:error.message || "failed to get products"


    })

        
    }
}

export const updateProduct = async (req,res )=>{
    const {id} = req.params
    const{name,quantity,price} = req.body
    try {
        const product = await Product.findById(id)
        if(!product){
            return res.status(404).json({
                success:false,
                message:"product not found"
            })
        }
const updatedProduct = await Product.findByIdAndUpdate(id,{name,quantity,price})

res.status(200).json({
    success:true,
    message:"updated product successfully",
    product

})

  
        
    } catch (error) {

        res.status(400).json({
            success:false,
            message:error.message || "failed to update product"
        })
        
    }
    
    
}

export const deleteProduct = async (req,res)=>{
    
    const {id} = req.params
    try {
        const product = await Product.findByIdAndDelete(id)
        if(!product){
            return res.status(404).json({
                success:false,
                message:"product not found"
            })
        }

        res.status(200).json({
    success:true,
    message:"deleted product successfully",
    

})
    } catch (error) {
    res.status(400).json({
        success:false,
        message:error.message || "failed to delette product"
    })
    
}


}




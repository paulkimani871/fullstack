import { apiUrl } from "@/lib/utils"
import axios from "axios"

const url = `${apiUrl}/products`;
export const createProduct = async (newProduct)=>{
    try {
        const res = await axios.post(url,{
            name: newProduct.name,
            price: newProduct.price,
            quantity: newProduct.quantity
        })

        const data = res.data

        return data
    } catch (error) {
        console.error(error);

    return null
    }
}

export const getProducts = async ()=>{
try {
    const res = await axios.get(url)
    const data = res.data

    return data?.products || []
} catch (error) {

    console.error(error);

    return null
    
    


}

}
export const getProduct = async (id)=>{

    try {
        
    } catch (error) {
        
    }
}

export const updateProduct = async(updatedProduct,id) =>{
    try {

        const res=await axios.put(`${url}/${id}`,{

            name:updatedProduct.name,
            price:updatedProduct.price,
            quantity:updatedProduct.quantity
        })
        const data = res.data
        return data


        
    } catch (error) {
         console.error(error);

    return null
        
    }
}  
export const deleteProduct = async (id)=>{
    try {

    const res =await axios.delete(`${url}/${id}`)
    const data = res.data
    return data 
        
    } catch (error) {
        
    }
}
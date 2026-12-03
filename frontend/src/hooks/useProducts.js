import { getProducts } from "@/services/apiProducts"
import { useQuery } from "@tanstack/react-query"

export const useProducts= ()=>{
    const {data:products,isLoading,isError} = useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    })

    return { products, isLoading, isError}

    
} 
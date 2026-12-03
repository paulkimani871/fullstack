import { updateProduct as updateProductApi } from "@/services/apiProducts";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateProduct(){

    const queryClient =useQueryClient()

    const {mutate,isPending,error} = useMutation({
        mutationKey:["products","update"],
        mutationFn:({product,productId})=> updateProductApi(product,productId),
        onSuccess:()=>{
            queryClient.invalidateQueries({
queryKey:["products"]

            })


        },
        onError:(error)=>{
            console.error(error)


        }



    })
    return{updateProduct:mutate,isPending,error}
}
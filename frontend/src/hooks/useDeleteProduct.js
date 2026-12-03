import { deleteProduct as deleteProductApi } from "@/services/apiProducts";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteProduct(){

    const queryClient = useQueryClient()
    const {mutate,isPending,error} = useMutation({
        mutationKey:["products","delete"],
        mutationFn:({productId})=> deleteProductApi(productId),
        onSuccess:()=>{

            queryClient.invalidateQueries({
                queryKey:["products"]
            })
        },

        onError:(error)=>{
            console.error(error);
        }

    })

    return {deleteProduct:mutate,isPending,error}

}
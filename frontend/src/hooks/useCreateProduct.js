import { createProduct as createProductApi } from "@/services/apiProducts"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useCreateProduct = ()=>{

    const queryClient = useQueryClient()

    const{mutate,isPending,error} = useMutation({

        mutationKey:["products","create"],
        mutationFn:({newProduct}) => createProductApi(newProduct),
        onSuccess: ()=>{

queryClient.invalidateQueries({
    queryKey:["products"]
})

        },
        onError:(error)=>{
console.error(error);

        }
    })

    return {createProduct: mutate, isPending, error}

}
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useDeleteProduct } from "@/hooks/useDeleteProduct"
import { Trash2Icon } from "lucide-react"
import { toast } from "./ui/toast"

export function DeleteProduct({product}) {

    const {deleteProduct,isPending,error} = useDeleteProduct()

    function handleDeleteProduct(){
deleteProduct({productId:product._id})

 toast.add({
            type: "success",
            description: "product deleted successfully.",
          })
    }


  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive"><Trash2Icon/></Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {product.name}</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick= {handleDeleteProduct} disabled={isPending}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

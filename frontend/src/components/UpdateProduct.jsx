import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "./ui/toast";
import { useUpdateProduct } from "@/hooks/useUpdateProduct";
import { PenBoxIcon } from "lucide-react";

export function UpdateProduct({product}) {
  const [open, setOpen] = useState(false);

  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const [quantity, setQuantity] = useState(product.quantity);
  const { updateProduct, isPending, error } = useUpdateProduct();

  // console.error(error);

  function handleUpdateProduct(e) {
    e.preventDefault();

    if (!name || !quantity || !price) return;

    const updatedProduct = { name, price, quantity };

    updateProduct({ product:updatedProduct,productId:product._id });
    setOpen(false);

    toast.add({
            type: "success",
            description: "product updated successfully.",
          })
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="outline"><PenBoxIcon/></Button>}
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <form id="update-product" onSubmit={handleUpdateProduct}>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                id="name"
                name="name"
              />
            </Field>
            <Field>
              <Label htmlFor="price">Price</Label>
              <Input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                id="price"
                name="price"
              />
            </Field>
            <Field>
              <Label htmlFor="quantity">quantity</Label>
              <Input
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                id="quantity"
                name="quantity"
              />
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button form="update-product" type="submit" disabled={isPending}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

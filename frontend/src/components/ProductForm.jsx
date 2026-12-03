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
import { useCreateProduct } from "@/hooks/useCreateProduct";
import { useState } from "react";
import { toast } from "./ui/toast";

export function ProductForm() {
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const { createProduct, isPending, error } = useCreateProduct();

  // console.error(error);

  function handleCreateProduct(e) {
    e.preventDefault();

    if (!name || !quantity || !price) return;

    const newProduct = { name, price, quantity };

    createProduct({ newProduct });
    setOpen(false);

    toast.add({
            type: "success",
            description: "product created successfully.",
          })
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="outline">create Product</Button>}
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <form id="create-product" onSubmit={handleCreateProduct}>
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
          <Button form="create-product" type="submit" disabled={isPending}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

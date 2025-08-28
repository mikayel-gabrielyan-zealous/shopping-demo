"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Minus, Plus, ShoppingCart } from "lucide-react";

import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCartStore } from "@/store/cart";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

// This is a client-side action, so we define it here.
// In a real app, you would likely have this in a separate file.
async function getProductById(id: string): Promise<Product | null> {
  // We are fetching from an API route we will create.
  const res = await fetch(`/api/products/${id}`);
  if (!res.ok) {
    return null;
  }
  return res.json();
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const { addToCart } = useCartStore();
  const { toast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      const fetchedProduct = await getProductById(params.id);
      setProduct(fetchedProduct);
      setIsLoading(false);
    };

    fetchProduct();
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <Skeleton className="aspect-square w-full rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-12 w-1/4" />
          <div className="flex gap-4">
            <Skeleton className="h-12 w-48" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to cart!",
      description: `${quantity} x ${product.name} has been added to your cart.`,
    });
    setQuantity(1);
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="grid md:grid-cols-2 gap-8 items-start shadow-xl p-4">
        <div className="aspect-square relative w-full rounded-lg overflow-hidden">
          <Image
            src={`/images/${product.image}`}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            data-ai-hint="product image"
          />
        </div>

        <div className="flex flex-col h-full">
          <CardHeader>
            <CardTitle className="text-4xl font-headline text-primary">
              {product.name}
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-primary/80 mt-2">
              ${product.price.toFixed(2)}
            </CardDescription>
          </CardHeader>

          <CardContent className="flex-grow">
            <p className="text-muted-foreground text-lg">
              {product.description}
            </p>
          </CardContent>

          <div className="p-6 pt-0 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={decrementQuantity}>
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
                }
                className="w-16 text-center"
                aria-label="Quantity"
              />
              <Button variant="outline" size="icon" onClick={incrementQuantity}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

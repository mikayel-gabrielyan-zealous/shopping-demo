// @ts-nocheck
"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { Input } from "@/components/ui/input";

export function CartItems() {
  const { items, totalPrice, totalItems, updateQuantity, removeFromCart } =
    useCartStore();

  const cartTotal = totalPrice();
  const itemsCount = totalItems();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-4 text-3xl font-bold font-headline tracking-tight text-primary">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Button
          asChild
          className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary">
              Your Shopping Cart ({itemsCount} items)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-4">
                  <Link
                    href={`/product/${product.id}`}
                    className="relative h-24 w-24 rounded-md overflow-hidden"
                  >
                    <Image
                      src={`/images/${product.image}`}
                      alt={product.name}
                      fill
                      className="object-cover"
                      data-ai-hint="product image"
                    />
                  </Link>
                  <div className="flex-grow">
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-semibold text-lg">{product.name}</h3>
                    </Link>
                    <p className="text-muted-foreground">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      readOnly
                      value={quantity}
                      className="w-12 text-center"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(product.id)}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card className="shadow-lg sticky top-24">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary">
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              asChild
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { loadStripe } from "@stripe/stripe-js";
import { useState } from "react";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export function CheckoutForm() {
  const router = useRouter();
  const { items, clearCart, totalPrice } = useCartStore();
  const { toast } = useToast();
  const total = totalPrice();
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error("Stripe.js not loaded");
      }

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      if (!response.ok) {
        throw new Error("Failed to create checkout session");
      }

      const { sessionId } = await response.json();

      clearCart();

      const { error } = await stripe.redirectToCheckout({ sessionId });

      if (error) {
        console.error(error);
        router.push("/cart"); // Redirect to cart on error
        toast({
          title: "Checkout Error",
          description:
            "Something went wrong during checkout. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast({
        title: "Error",
        description: "Could not initiate Stripe checkout.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="text-center">
      <p className="text-lg text-muted-foreground mb-6">
        You will be redirected to Stripe to complete your payment securely.
      </p>
      <Button
        onClick={handleCheckout}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6"
        disabled={isLoading || items.length === 0}
      >
        {isLoading ? (
          "Processing..."
        ) : (
          <>
            <CreditCard className="mr-2 h-5 w-5" /> Pay ${total.toFixed(2)} with
            Stripe
          </>
        )}
      </Button>
    </div>
  );
}

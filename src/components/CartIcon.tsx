'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function CartIcon() {
  const { totalItems } = useCartStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const itemCount = isClient ? totalItems() : 0;

  return (
    <Button asChild variant="ghost" size="icon" className="relative text-accent-foreground hover:bg-accent/20">
      <Link href="/cart">
        <ShoppingCart className="h-6 w-6 text-primary" />
        <span className="sr-only">Shopping Cart</span>
        {itemCount > 0 && (
          <Badge 
            variant="default" 
            className="absolute -top-2 -right-2 h-6 w-6 rounded-full flex items-center justify-center bg-accent text-accent-foreground p-0"
          >
            {itemCount}
          </Badge>
        )}
      </Link>
    </Button>
  );
}

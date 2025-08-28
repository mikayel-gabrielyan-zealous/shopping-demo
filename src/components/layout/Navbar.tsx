import Link from 'next/link';
import { Package } from 'lucide-react';
import { CartIcon } from '@/components/CartIcon';

export default function Navbar() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
          <Package className="h-7 w-7" />
          <span className="text-xl font-bold font-headline tracking-tight">BucketList</span>
        </Link>
        <nav className="flex items-center gap-4">
          <CartIcon />
        </nav>
      </div>
    </header>
  );
}

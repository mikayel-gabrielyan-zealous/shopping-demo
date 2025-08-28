import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function SuccessPage() {
  return (
    <div className="flex items-center justify-center py-20">
      <Card className="w-full max-w-md text-center shadow-xl">
        <CardHeader>
          <div className="mx-auto bg-accent/20 rounded-full p-4 w-fit">
            <CheckCircle2 className="h-16 w-16 text-accent" />
          </div>
          <CardTitle className="text-3xl font-headline text-primary mt-4">Payment Successful!</CardTitle>
          <CardDescription className="text-lg">
            Thank you for your order. Your items will be shipped shortly.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/">Continue Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

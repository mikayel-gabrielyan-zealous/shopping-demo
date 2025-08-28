import { ProductCard } from "@/components/ProductCard";
import dbConnect from "@/lib/db";
import ProductModel from "@/models/Product";
import type { Product } from "@/lib/types";
import { products as mockProducts } from "@/lib/mock-data";

async function getProducts(): Promise<Product[]> {
  // Gracefully handle missing MONGODB_URI
  if (!process.env.MONGODB_URI) {
    console.warn(
      "MONGODB_URI not found, using mock data. Please set it in your .env.local file."
    );
    return mockProducts;
  }

  try {
    await dbConnect();

    // For demonstration, we'll seed the database if it's empty
    const count = await ProductModel.countDocuments();
    if (count === 0) {
      await ProductModel.insertMany(mockProducts);
    }

    const products = await ProductModel.find({});
    // Mongoose returns documents, so we need to convert them to plain objects
    // and ensure the `id` field is a string, not an ObjectId.
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("Failed to connect to the database, using mock data.", error);
    return mockProducts;
  }
}

export default async function Home() {
  const allProducts: Product[] = await getProducts();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">
          Discover Our Collection
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          High-quality products curated just for you.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {allProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

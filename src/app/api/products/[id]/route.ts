import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import ProductModel from "@/models/Product";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    const product = await ProductModel.findById(params.id);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(JSON.parse(JSON.stringify(product)));
  } catch (error) {
    console.error("Failed to fetch product:", error);
    // Handle cases where the ID format is invalid for MongoDB
    if (error instanceof Error && error.name === "CastError") {
      return NextResponse.json(
        { message: "Invalid product ID format" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

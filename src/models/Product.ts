import mongoose, { Schema, Document, models, model } from 'mongoose';
import type { Product } from '@/lib/types';

const ProductSchema: Schema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
});

// Note: Mongoose automatically adds `id` which is a virtual for `_id`.
// We need to ensure that the `id` virtual is included when converting the document to JSON.
ProductSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
  },
});

export interface ProductDocument extends Omit<Product, 'id'>, Document {}

export default models.Product || model<ProductDocument>('Product', ProductSchema);

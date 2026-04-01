import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const checkoutSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
});

export const productSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.coerce.number().positive("Price must be positive"),
  description: z.string().min(1, "Description is required"),
  categoryId: z.coerce.number().positive("Category is required"),
  images: z.array(z.string().url()).min(1, "At least one image is required"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
export type ProductFormValues = z.infer<typeof productSchema>;

import { z } from "zod";

export const productSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  sku: z.string(),
  description: z.string(),
  priceGBP: z.number(),
  imageUrl: z.string(),
  loadCapacity: z.string().optional(),
  material: z.string().optional(),
  size: z.string().optional(),
  angleRange: z.string().optional(),
  inStock: z.boolean().default(true),
  category: z.enum(["kit", "spare"]).default("kit"),
  whatsInTheBox: z.array(z.string()).optional(),
});

export const orderSchema = z.object({
  id: z.string(),
  stripeSessionId: z.string(),
  items: z.array(z.object({
    productId: z.number(),
    productName: z.string(),
    quantity: z.number(),
    unitPriceGBP: z.number(),
  })),
  totalGBP: z.number(),
  customerEmail: z.string().optional(),
  status: z.enum(["pending", "completed", "failed"]).default("pending"),
  createdAt: z.string(),
});

export const quoteRequestSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Valid email is required"),
  projectPostcode: z.string().min(3, "Project postcode is required"),
  productsOfInterest: z.string().min(1, "Please specify products of interest"),
  quantity: z.number().min(1).default(1),
  technicalRequirements: z.string().optional(),
  createdAt: z.string().optional(),
});

export const insertProductSchema = productSchema.omit({ id: true });
export const insertOrderSchema = orderSchema.omit({ id: true, createdAt: true });
export const insertQuoteRequestSchema = quoteRequestSchema.omit({ id: true, createdAt: true });

export type Product = z.infer<typeof productSchema>;
export type Order = z.infer<typeof orderSchema>;
export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type InsertQuoteRequest = z.infer<typeof insertQuoteRequestSchema>;

export const invoicePaymentRequestSchema = z.object({
  invoiceReference: z.string().min(1, "Invoice reference is required"),
  amountGBP: z.number().min(1, "Amount must be at least £0.01"),
  email: z.string().email("Valid email is required"),
});

export type InvoicePaymentRequest = z.infer<typeof invoicePaymentRequestSchema>;

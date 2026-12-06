import { z } from "zod";
import { boolean, integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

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

export const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  productCount: z.number(),
});

export type Category = z.infer<typeof categorySchema>;

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description").notNull(),
  productCount: integer("product_count").notNull().default(0),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  sku: varchar("sku", { length: 100 }).notNull(),
  description: text("description").notNull(),
  price: varchar("price", { length: 50 }).notNull(),
  categoryId: integer("category_id").notNull(),
  loadCapacity: varchar("load_capacity", { length: 255 }),
  material: varchar("material", { length: 255 }),
  size: varchar("size", { length: 255 }),
  inStock: boolean("in_stock").notNull().default(true),
  featured: boolean("featured").notNull().default(false),
  imageUrl: text("image_url").notNull(),
});

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  company: varchar("company", { length: 255 }),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const customerRegisterSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().optional(),
  company: z.string().optional(),
});

export const customerLoginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;

import bcrypt from 'bcryptjs';
import { Request, Response, NextFunction } from 'express';
import { db } from './db';
import { customers, type Customer, type InsertCustomer, customerLoginSchema, customerRegisterSchema } from '@shared/schema';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

// Customer authentication middleware
export const authenticateCustomer = async (req: Request, res: Response, next: NextFunction) => {
  const customerId = (req.session as any)?.customerId;
  
  if (!customerId) {
    return res.status(401).json({ message: 'Customer authentication required' });
  }

  try {
    const [customer] = await db.select().from(customers).where(eq(customers.id, customerId));
    if (!customer || !customer.isActive) {
      return res.status(401).json({ message: 'Customer account not found or inactive' });
    }

    (req as any).customer = customer;
    next();
  } catch (error) {
    console.error('Customer authentication error:', error);
    res.status(500).json({ message: 'Authentication error' });
  }
};

// Optional customer authentication (for mixed endpoints)
export const optionalCustomerAuth = async (req: Request, res: Response, next: NextFunction) => {
  const customerId = (req.session as any)?.customerId;
  
  if (customerId) {
    try {
      const [customer] = await db.select().from(customers).where(eq(customers.id, customerId));
      if (customer && customer.isActive) {
        (req as any).customer = customer;
      }
    } catch (error) {
      console.error('Optional customer auth error:', error);
    }
  }
  
  next();
};

// Hash password
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

// Verify password
export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

// Register customer
export const registerCustomer = async (customerData: z.infer<typeof customerRegisterSchema>): Promise<Customer> => {
  // Check if email already exists
  const [existingCustomer] = await db.select().from(customers).where(eq(customers.email, customerData.email));
  if (existingCustomer) {
    throw new Error('Email already registered');
  }

  // Hash password
  const passwordHash = await hashPassword(customerData.password);

  // Create customer
  const [customer] = await db.insert(customers).values({
    email: customerData.email,
    passwordHash,
    firstName: customerData.firstName,
    lastName: customerData.lastName,
    phone: customerData.phone || null,
    company: customerData.company || null,
  }).returning();

  return customer;
};

// Login customer
export const loginCustomer = async (loginData: z.infer<typeof customerLoginSchema>): Promise<Customer> => {
  const [customer] = await db.select().from(customers).where(eq(customers.email, loginData.email));
  
  if (!customer) {
    throw new Error('Invalid email or password');
  }

  if (!customer.isActive) {
    throw new Error('Account is inactive');
  }

  const isValid = await verifyPassword(loginData.password, customer.passwordHash);
  if (!isValid) {
    throw new Error('Invalid email or password');
  }

  return customer;
};
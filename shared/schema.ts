import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Booking requests table
export const bookingRequests = pgTable("booking_requests", {
  id: varchar("id", { length: 50 }).primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  checkIn: text("check_in").notNull(),
  checkOut: text("check_out").notNull(),
  guests: integer("guests").notNull(),
  houseId: varchar("house_id", { length: 50 }),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookingRequestSchema = createInsertSchema(bookingRequests).omit({ 
  id: true, 
  createdAt: true 
});
export type InsertBookingRequest = z.infer<typeof insertBookingRequestSchema>;
export type BookingRequest = typeof bookingRequests.$inferSelect;

// Static data types for frontend
export interface HouseData {
  id: string;
  name: string;
  description: string;
  area: number;
  floors: number;
  maxGuests: number;
  hasSeparateBedroom: boolean;
  hasSauna: boolean;
  hasBathTub: boolean;
  priceFrom: number;
  features: string[];
  images: string[];
}

export interface ServiceData {
  id: string;
  name: string;
  description: string;
  price: number;
  duration?: string;
  capacity?: string;
  extras?: { name: string; price: number }[];
  image: string;
  images?: string[];
}

export interface BenefitData {
  id: string;
  icon: string;
  title: string;
  description: string;
}

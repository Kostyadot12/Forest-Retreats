import { randomUUID } from "crypto";
import { db } from "./db";
import { bookingRequests, type BookingRequest, type InsertBookingRequest } from "@shared/schema";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  createBooking(booking: InsertBookingRequest): Promise<BookingRequest>;
  getBookings(): Promise<BookingRequest[]>;
  getBookingById(id: string): Promise<BookingRequest | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createBooking(insertBooking: InsertBookingRequest): Promise<BookingRequest> {
    const id = randomUUID();
    const [booking] = await db
      .insert(bookingRequests)
      .values({
        ...insertBooking,
        id,
      })
      .returning();
    return booking;
  }

  async getBookings(): Promise<BookingRequest[]> {
    return await db
      .select()
      .from(bookingRequests)
      .orderBy(desc(bookingRequests.createdAt));
  }

  async getBookingById(id: string): Promise<BookingRequest | undefined> {
    const [booking] = await db
      .select()
      .from(bookingRequests)
      .where(eq(bookingRequests.id, id));
    return booking;
  }
}

export const storage = new DatabaseStorage();

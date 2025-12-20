import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { sendBookingNotification } from "./email";

const bookingRequestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone must be at least 10 characters"),
  email: z.string().email().optional().or(z.literal("")),
  checkIn: z.string().min(1, "Check-in date is required"),
  checkOut: z.string().min(1, "Check-out date is required"),
  guests: z.number().int().min(1).max(10),
  houseId: z.string().optional(),
  message: z.string().optional(),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Create booking request
  app.post("/api/bookings", async (req, res) => {
    try {
      const parsed = bookingRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({
          message: "Validation error",
          errors: parsed.error.flatten().fieldErrors,
        });
      }

      const booking = await storage.createBooking({
        ...parsed.data,
        email: parsed.data.email || undefined,
      });

      console.log("New booking request:", {
        id: booking.id,
        name: booking.name,
        phone: booking.phone,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guests: booking.guests,
        houseId: booking.houseId,
      });

      // Send email notification via Resend
      const emailSent = await sendBookingNotification({
        name: booking.name,
        phone: booking.phone,
        email: booking.email || undefined,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guests: booking.guests,
        houseId: booking.houseId || undefined,
        message: booking.message || undefined,
      });

      if (!emailSent) {
        console.warn("Failed to send email notification for booking:", booking.id);
      }

      return res.status(201).json({
        message: "Booking request created successfully",
        id: booking.id,
        emailSent,
      });
    } catch (error) {
      console.error("Error creating booking:", error);
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  });

  // Get all bookings (for admin purposes)
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      return res.json(bookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  });

  // Get booking by ID
  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBookingById(req.params.id);
      
      if (!booking) {
        return res.status(404).json({
          message: "Booking not found",
        });
      }

      return res.json(booking);
    } catch (error) {
      console.error("Error fetching booking:", error);
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  });

  // Houses data endpoint (static data)
  app.get("/api/houses", async (req, res) => {
    const houses = [
      {
        id: "house-1",
        name: "Дом №1",
        area: 65,
        floors: 2,
        maxGuests: 4,
        hasSauna: true,
        hasBathTub: true,
        priceFrom: 10000,
      },
      {
        id: "house-2",
        name: "Дом №2",
        area: 75,
        floors: 2,
        maxGuests: 6,
        hasSauna: true,
        hasBathTub: true,
        priceFrom: 10000,
      },
      {
        id: "house-3",
        name: "Дом №3",
        area: 36,
        floors: 1,
        maxGuests: 3,
        hasSauna: false,
        hasBathTub: true,
        priceFrom: 8000,
      },
      {
        id: "house-4",
        name: "Дом №4",
        area: 36,
        floors: 1,
        maxGuests: 3,
        hasSauna: false,
        hasBathTub: true,
        priceFrom: 8000,
      },
    ];
    return res.json(houses);
  });

  // Services data endpoint (static data)
  app.get("/api/services", async (req, res) => {
    const services = [
      {
        id: "bath-tub",
        name: "Банный чан на дровах",
        price: 7000,
        duration: "4-5 часов",
        capacity: "2-6 человек",
      },
      {
        id: "sauna",
        name: "Финская сауна",
        price: 5000,
        duration: "3 часа",
        capacity: "До 4 человек",
      },
    ];
    return res.json(services);
  });

  return httpServer;
}

import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Get all beta signups (protected with admin password)
  app.get(api.waitlist.list.path, async (req, res) => {
    try {
      const adminPassword = process.env.ADMIN_PASSWORD;
      const providedPassword = req.headers['x-admin-password'] as string;
      
      if (!adminPassword) {
        return res.status(500).json({ message: "Admin password not configured" });
      }
      
      if (!providedPassword || providedPassword !== adminPassword) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      
      const entries = await storage.getAllWaitlistEntries();
      res.json(entries);
    } catch (err) {
      throw err;
    }
  });

  // Beta signup route
  app.post(api.waitlist.create.path, async (req, res) => {
    try {
      const input = api.waitlist.create.input.parse(req.body);
      
      const existing = await storage.getWaitlistEntryByEmail(input.email);
      if (existing) {
        return res.status(409).json({ message: "That contact is already signed up" });
      }

      const entry = await storage.createWaitlistEntry(input);
      res.status(201).json(entry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Contact Route
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}

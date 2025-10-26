import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactEmail } from "./email";
import { insertContactSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validationResult = insertContactSchema.safeParse(req.body);

      if (!validationResult.success) {
        const error = fromZodError(validationResult.error);
        return res.status(400).json({
          success: false,
          error: error.message,
        });
      }

      const submission = validationResult.data;

      const savedSubmission = await storage.createContactSubmission(submission);

      const emailResult = await sendContactEmail(submission);

      if (!emailResult.success) {
        console.error("Email sending failed, but submission was saved");
      }

      return res.json({
        success: true,
        message: "Your message has been received. We'll get back to you soon!",
        submission: savedSubmission,
      });
    } catch (error) {
      console.error("Error processing contact submission:", error);
      return res.status(500).json({
        success: false,
        error: "Failed to process your submission. Please try again.",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

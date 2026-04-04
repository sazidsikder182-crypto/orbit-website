import { Router } from "express";
import { db } from "@workspace/db";
import { reservationsTable } from "@workspace/db";

const router = Router();

router.get("/", async (req, res) => {
  const reservations = await db.select().from(reservationsTable).orderBy(reservationsTable.createdAt);
  res.json(reservations);
});

router.post("/", async (req, res) => {
  const { customerName, customerPhone, customerEmail, date, time, guests, specialRequests } = req.body;
  if (!customerName || !customerPhone || !date || !time || !guests) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const [reservation] = await db.insert(reservationsTable).values({
    customerName,
    customerPhone,
    customerEmail,
    date,
    time,
    guests: Number(guests),
    specialRequests,
    status: "confirmed",
  }).returning();
  res.status(201).json(reservation);
});

export default router;

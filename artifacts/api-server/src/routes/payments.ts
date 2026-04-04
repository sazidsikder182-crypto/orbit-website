import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

const router = Router();

router.post("/", async (req, res) => {
  const { orderId, paymentMethod, amount, cardNumber, cardExpiry, cardCvv, cardName, upiId } = req.body;

  if (!orderId || !paymentMethod || !amount) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, Number(orderId)));
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Simulate a 98% success rate for card/upi, always success for COD
  const shouldSucceed = paymentMethod === "cash-on-delivery" || Math.random() > 0.02;

  if (!shouldSucceed) {
    return res.json({
      success: false,
      transactionId: "",
      paymentMethod,
      amount,
      message: "Payment declined. Please check your card details and try again.",
      orderId: Number(orderId),
    });
  }

  const transactionId = `TXN${Date.now()}${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  // Update the order status to confirmed after payment
  await db.update(ordersTable)
    .set({ status: "confirmed", updatedAt: new Date() })
    .where(eq(ordersTable.id, Number(orderId)));

  const methodMessages: Record<string, string> = {
    card: `Payment of ₹${amount} completed via card ending in ${cardNumber?.slice(-4) || "****"}`,
    upi: `Payment of ₹${amount} completed via UPI${upiId ? ` (${upiId})` : ""}`,
    "cash-on-delivery": `Cash on Delivery confirmed. Pay ₹${amount} on delivery.`,
  };

  res.json({
    success: true,
    transactionId,
    paymentMethod,
    amount,
    message: methodMessages[paymentMethod] || `Payment of ₹${amount} successful`,
    orderId: Number(orderId),
  });
});

export default router;

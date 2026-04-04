import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable, menuItemsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  const { status } = req.query;
  let query = db.select().from(ordersTable).$dynamic();
  if (status) {
    query = query.where(eq(ordersTable.status, String(status)));
  }
  const orders = await query.orderBy(ordersTable.createdAt);
  res.json(orders.map(o => ({
    ...o,
    subtotal: parseFloat(o.subtotal as string),
    deliveryFee: parseFloat(o.deliveryFee as string),
    total: parseFloat(o.total as string),
  })));
});

router.post("/", async (req, res) => {
  const { customerName, customerPhone, customerEmail, deliveryAddress, orderType, items, specialInstructions } = req.body;

  if (!customerName || !customerPhone || !orderType || !items?.length) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const menuIds = items.map((i: { menuItemId: number }) => i.menuItemId);
  const menuItems = await db.select().from(menuItemsTable).where(
    (await import("drizzle-orm")).inArray(menuItemsTable.id, menuIds)
  );

  const orderItems = items.map((i: { menuItemId: number; quantity: number }) => {
    const menuItem = menuItems.find(m => m.id === i.menuItemId);
    if (!menuItem) throw new Error(`Menu item ${i.menuItemId} not found`);
    return {
      menuItemId: i.menuItemId,
      name: menuItem.name,
      price: parseFloat(menuItem.price as string),
      quantity: i.quantity,
    };
  });

  const subtotal = orderItems.reduce((sum: number, i: { price: number; quantity: number }) => sum + i.price * i.quantity, 0);
  const deliveryFee = orderType === "delivery" ? 49 : 0;
  const total = subtotal + deliveryFee;
  const estimatedDeliveryTime = orderType === "delivery" ? "30-45 minutes" : orderType === "pickup" ? "15-20 minutes" : null;

  const [order] = await db.insert(ordersTable).values({
    customerName,
    customerPhone,
    customerEmail,
    deliveryAddress,
    orderType,
    status: "pending",
    items: orderItems,
    subtotal: String(subtotal),
    deliveryFee: String(deliveryFee),
    total: String(total),
    estimatedDeliveryTime,
    specialInstructions,
  }).returning();

  res.status(201).json({
    ...order,
    subtotal: parseFloat(order.subtotal as string),
    deliveryFee: parseFloat(order.deliveryFee as string),
    total: parseFloat(order.total as string),
  });
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, id));
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json({
    ...order,
    subtotal: parseFloat(order.subtotal as string),
    deliveryFee: parseFloat(order.deliveryFee as string),
    total: parseFloat(order.total as string),
  });
});

router.patch("/:id/status", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  const validStatuses = ["pending", "confirmed", "preparing", "out-for-delivery", "delivered", "cancelled"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const [order] = await db.update(ordersTable)
    .set({ status, updatedAt: new Date() })
    .where(eq(ordersTable.id, id))
    .returning();
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json({
    ...order,
    subtotal: parseFloat(order.subtotal as string),
    deliveryFee: parseFloat(order.deliveryFee as string),
    total: parseFloat(order.total as string),
  });
});

export default router;

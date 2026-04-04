import { Router } from "express";
import { db } from "@workspace/db";
import { reviewsTable, menuItemsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  const reviews = await db.select({
    id: reviewsTable.id,
    customerName: reviewsTable.customerName,
    rating: reviewsTable.rating,
    comment: reviewsTable.comment,
    menuItemId: reviewsTable.menuItemId,
    menuItemName: menuItemsTable.name,
    createdAt: reviewsTable.createdAt,
  })
    .from(reviewsTable)
    .leftJoin(menuItemsTable, eq(reviewsTable.menuItemId, menuItemsTable.id))
    .orderBy(reviewsTable.createdAt);
  res.json(reviews);
});

router.post("/", async (req, res) => {
  const { customerName, rating, comment, menuItemId } = req.body;
  if (!customerName || !rating || !comment) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Rating must be between 1 and 5" });
  }
  const [review] = await db.insert(reviewsTable).values({
    customerName,
    rating: Number(rating),
    comment,
    menuItemId: menuItemId ? Number(menuItemId) : null,
  }).returning();
  res.status(201).json(review);
});

export default router;

import { Router } from "express";
import { db } from "@workspace/db";
import { menuItemsTable, menuCategoriesTable, reviewsTable, ordersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { sql } from "drizzle-orm";

const router = Router();

router.get("/featured", async (req, res) => {
  const featuredItems = await db.select({
    id: menuItemsTable.id,
    categoryId: menuItemsTable.categoryId,
    categoryName: menuCategoriesTable.name,
    name: menuItemsTable.name,
    description: menuItemsTable.description,
    price: menuItemsTable.price,
    imageUrl: menuItemsTable.imageUrl,
    isVegetarian: menuItemsTable.isVegetarian,
    isSpicy: menuItemsTable.isSpicy,
    isFeatured: menuItemsTable.isFeatured,
    rating: menuItemsTable.rating,
    tags: menuItemsTable.tags,
  })
    .from(menuItemsTable)
    .leftJoin(menuCategoriesTable, eq(menuItemsTable.categoryId, menuCategoriesTable.id))
    .where(eq(menuItemsTable.isFeatured, true))
    .limit(6);

  const topRated = await db.select({
    id: menuItemsTable.id,
    categoryId: menuItemsTable.categoryId,
    categoryName: menuCategoriesTable.name,
    name: menuItemsTable.name,
    description: menuItemsTable.description,
    price: menuItemsTable.price,
    imageUrl: menuItemsTable.imageUrl,
    isVegetarian: menuItemsTable.isVegetarian,
    isSpicy: menuItemsTable.isSpicy,
    isFeatured: menuItemsTable.isFeatured,
    rating: menuItemsTable.rating,
    tags: menuItemsTable.tags,
  })
    .from(menuItemsTable)
    .leftJoin(menuCategoriesTable, eq(menuItemsTable.categoryId, menuCategoriesTable.id))
    .orderBy(desc(menuItemsTable.rating))
    .limit(4);

  const latestReviews = await db.select().from(reviewsTable).orderBy(desc(reviewsTable.createdAt)).limit(5);

  res.json({
    featuredItems: featuredItems.map(i => ({ ...i, price: parseFloat(i.price as string), rating: i.rating ? parseFloat(i.rating as string) : null })),
    topRated: topRated.map(i => ({ ...i, price: parseFloat(i.price as string), rating: i.rating ? parseFloat(i.rating as string) : null })),
    latestReviews,
  });
});

router.get("/stats", async (req, res) => {
  const [totalDishes] = await db.select({ count: sql<number>`count(*)::int` }).from(menuItemsTable);
  const [totalOrders] = await db.select({ count: sql<number>`count(*)::int` }).from(ordersTable);
  const [avgRating] = await db.select({ avg: sql<number>`coalesce(avg(rating), 4.8)::numeric(3,1)` }).from(reviewsTable);

  res.json({
    totalDishes: totalDishes?.count || 45,
    happyCustomers: 12500,
    yearsOfExperience: 8,
    avgRating: parseFloat(String(avgRating?.avg || 4.8)),
    totalOrders: totalOrders?.count || 0,
  });
});

export default router;

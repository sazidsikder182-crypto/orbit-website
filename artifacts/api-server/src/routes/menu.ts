import { Router } from "express";
import { db } from "@workspace/db";
import { menuCategoriesTable, menuItemsTable } from "@workspace/db";
import { eq, ilike, sql } from "drizzle-orm";

const router = Router();

router.get("/categories", async (req, res) => {
  const categories = await db.select({
    id: menuCategoriesTable.id,
    name: menuCategoriesTable.name,
    description: menuCategoriesTable.description,
    icon: menuCategoriesTable.icon,
    itemCount: sql<number>`count(${menuItemsTable.id})::int`,
  })
    .from(menuCategoriesTable)
    .leftJoin(menuItemsTable, eq(menuItemsTable.categoryId, menuCategoriesTable.id))
    .groupBy(menuCategoriesTable.id);
  res.json(categories);
});

router.get("/items", async (req, res) => {
  const { categoryId, featured, search } = req.query;
  let query = db.select({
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
    .$dynamic();

  const conditions = [];
  if (categoryId) {
    conditions.push(eq(menuItemsTable.categoryId, Number(categoryId)));
  }
  if (featured === "true") {
    conditions.push(eq(menuItemsTable.isFeatured, true));
  }
  if (search) {
    conditions.push(ilike(menuItemsTable.name, `%${search}%`));
  }

  if (conditions.length > 0) {
    const { and } = await import("drizzle-orm");
    const items = await query.where(and(...conditions));
    res.json(items.map(i => ({ ...i, price: parseFloat(i.price as string), rating: i.rating ? parseFloat(i.rating as string) : null })));
  } else {
    const items = await query;
    res.json(items.map(i => ({ ...i, price: parseFloat(i.price as string), rating: i.rating ? parseFloat(i.rating as string) : null })));
  }
});

router.get("/items/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [item] = await db.select({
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
    .where(eq(menuItemsTable.id, id));

  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json({ ...item, price: parseFloat(item.price as string), rating: item.rating ? parseFloat(item.rating as string) : null });
});

export default router;

import { db } from "@/lib/prismadb";

export const getStockCount = async (id: string) => {
  const stockCount = await db.product.count({
    where: {
      storeId: id,
      isArchived: false,
    },
  });
  return stockCount;
};

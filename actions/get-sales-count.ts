import { db } from "@/lib/prismadb";

export const getSalesCount = async (id: string) => {
  const salesCount = await db.order.count({
    where: {
      storeId: id,
      isPaid: true,
    },
  });
  return salesCount
};

import ProductForm from "@/components/forms/ProductForm";
import { db } from "@/lib/prismadb";

const NewProductPage = async ({
  params,
}: {
  params: { productId: string; storeId: string };
}) => {
  const categories = await db.category.findMany({
    where: {
      storeId: params.storeId,
    },
  });
  const sizes = await db.size.findMany({
    where: {
      storeId: params.storeId,
    },
  });

  const colors = await db.color.findMany({
    where: {
      storeId: params.storeId,
    },
  });

  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <ProductForm
          categories={categories}
          sizes={sizes}
          colors={colors}
          initialData={null}
        />
      </div>
    </div>
  );
};

export default NewProductPage;

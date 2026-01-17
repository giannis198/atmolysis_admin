
import CategoryForm from "@/components/forms/CategoryForm";
import { db } from "@/lib/prismadb";


const NewCategoryPage = async ({params}:{ params:{storeId:string}}) => {
  const billboards = await db.billboard.findMany({
    where: {
      storeId: params.storeId,
    },
  });
  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <CategoryForm billboards={billboards} initialData={null} />
      </div>
    </div>
  );
};

export default NewCategoryPage;

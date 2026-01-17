import SizesForm from "@/components/forms/SizesForm";
import { db } from "@/lib/prismadb";

const SizePage = async ({ params }: { params: { sizeId: string } }) => {
  console.log("ID", params.sizeId);

  const size = await db.size.findFirst({
    where: {
      id: params.sizeId,
    },
  });

  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <SizesForm initialData={size} />
      </div>
    </div>
  );
};

export default SizePage;

import BillboardForm from "@/components/forms/BillboardForm";


const NewBillboardPage = async () => {
 
  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <BillboardForm initialData={null} />
      </div>
    </div>
  );
};

export default NewBillboardPage;

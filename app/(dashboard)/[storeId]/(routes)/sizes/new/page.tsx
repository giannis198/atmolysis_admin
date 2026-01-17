import SizesForm from "@/components/forms/SizesForm";

const NewSizesPage = async () => {
  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <SizesForm initialData={null} />
      </div>
    </div>
  );
};

export default NewSizesPage;

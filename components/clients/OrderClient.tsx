import Heading from "../ui/heading";
import { Separator } from "../ui/separator";

import { DataTable } from "../ui/data-table";

import { OrderColumn, columns } from "../collumns/OrderColumns";

interface Props {
  data: OrderColumn[];
}

const OrderClient = ({ data }: Props) => {
  return (
    <>
      <Heading
        title={`Orders (${data.length})`}
        description="Manage orders for your store"
      />
      <Separator />
      <DataTable columns={columns} data={data} searchKey="products" />
    </>
  );
};

export default OrderClient;

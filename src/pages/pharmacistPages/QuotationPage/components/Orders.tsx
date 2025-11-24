import { useEffect } from "react";
import { useAppSelector } from "../../../../app/store";
import { OrderInterface } from "src/interfaces/orderInteface";

interface DataType {
  setOrder: (obj: OrderInterface | null) => void;
  order: OrderInterface | null;
}

const Orders: React.FC<DataType> = ({ setOrder, order }) => {
  const orders = useAppSelector((state) => state.quotations?.data);
  useEffect(() => {
    if (order !== null) {
      const selectedQuotation = orders?.filter(
        (item: OrderInterface) => item?._id === order?._id,
      );
      selectedQuotation?.length && setOrder(selectedQuotation[0]);
    } else {
      setOrder(null);
    }
  }, [orders]);
  return (
    <>
      <div className="flex justify-center overflow-scroll flex-col flex-wrap md:flex-nowrap max-h-[250px] md:justify-start md:my-1 md:max-h-[calc(100vh-300px)] no-scrollbar">
        {orders?.map((item: OrderInterface) => {
          return (
            <div key={item?._id}>
              <div
                onClick={() => {
                  setOrder(item);
                }}
                className={`min-w-[200px] col-span-12 md:col-span-6 lg:col-span-12 grid grid-cols-12 shadow-lg cursor-pointer  rounded-xl m-2 mb-2 p-3 ${order === item ? "bg-white border border-primary" : " bg-white border"}`}
              >
                <div className="order-2 lg:order-1 col-span-12 md:col-span-8">
                  <h6 className="  text-text-grey text-sm mb-1">Order ID</h6>
                  <h6 className="text-sm font-medium">{item._id}</h6>
                </div>
                <h5 className="order-1 lg:order-2 ms-auto lg:m-auto text-[0.7rem] py-1 px-2 col-span-12 lg:col-span-4 text-red border border-[#F11F52] rounded-md">
                  NEW ORDER
                </h5>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Orders;

import { useState } from "react";
import OrderDetails from "./components/OrderDetails";
import Orders from "./components/Orders";
import Loader from "../../../components/Loader";
import ErrorPage from "../../../components/ErrorPage";
import NothingToShow from "../../../components/NothingToShow";
import { useAppSelector } from "../../../app/store";
import { OrderInterface } from "src/interfaces/orderInteface";

const Quotation = () => {
  const [order, setOrder] = useState<OrderInterface | null>(null);
  const quotations = useAppSelector((state) => state.quotations);

  return (
    <>
      {quotations.isLoading && <Loader />}
      {quotations.isError && <ErrorPage />}
      {!quotations.data?.length ? <NothingToShow /> :
        <div className="min-h-[calc(100vh-80px)] bg-[#EBF6F9]">
          <div className="grid grid-cols-12 gap-[20px] px-2 max-w-[1200px] m-auto">
            <div className="col-span-12 md:col-span-4">
              <Orders setOrder={setOrder} order={order} />
            </div>
            <div className=" col-span-12 md:col-span-8">
              <OrderDetails setOrder={setOrder} order={order} />
            </div>
          </div>
        </div>}
    </>
  )
};

export default Quotation;

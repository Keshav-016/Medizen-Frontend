import { useEffect } from "react";
import { getAllOrdersDetails } from "../../../../features/adminAllOrderSlice";
import NothingToShow from "../../../../components/NothingToShow";
import { useAppDispatch, useAppSelector } from "../../../../app/store";
import { UserOrderInterface } from "../../../../interfaces/userOrderInterface";
import AllOrdersCards from "./AllOrdersCards";

const CustomerData = ({ page }: { page: number }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAllOrdersDetails(page));
  }, [dispatch, page]);

  const customerData = useAppSelector((state) => state?.adminAllOrder?.data);
  const customerDataIsError = useAppSelector((state) => state?.adminAllOrder?.isError);
  const customerDataIsLoading = useAppSelector((state) => state?.adminAllOrder?.isLoading);


  return (
    <div className="px-3 max-h-[71vh] overflow-x-scroll no-scrollbar">
      <div className="min-w-[760px] max-w-[1200px] mx-auto rounded-lg pb-1 bg-white">
        <div className="grid grid-cols-12 ps-5 py-5 text-[0.9rem] bg-white rounded-t-lg text-slate-400">
          <div className="col-span-3">Order ID</div>
          <div className="col-span-2">Customer Name</div>
          <div className="col-span-2">Order Date/Time</div>
          <div className="col-span-3">Customer Address</div>
          <div className="col-span-2">Status</div>
        </div>
        <div className="cursor-pointer max-h-[69vh] overflow-scroll no-scrollbar">
          {!customerData?.length && !customerDataIsError && !customerDataIsLoading && <NothingToShow /> }
          { customerData?.length && !customerDataIsError && !customerDataIsLoading &&  customerData.map((item: UserOrderInterface) => (
            <AllOrdersCards item={item} key={item._id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerData;

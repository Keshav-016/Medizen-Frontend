import { useEffect, useState } from "react";
import OrderCards from "./OrderCards";
import { getAllUserOrders } from "../features/userFinalOrderSlice";
import { useAppDispatch, useAppSelector } from "../app/store";
import ErrorPage from "./ErrorPage";
import Loader from "./Loader";
import { OrderStatus } from "../enum/orderStatus";

const UserOrderComponent = () => {
  const [dateFilter, setDateFilter] = useState<number>(
    new Date().getFullYear()
  );
  const [orderStatus, setOrderStatus] = useState<string>("");
  const dispatch = useAppDispatch();
  const userOrders = useAppSelector((state) => state.userOrders);

  useEffect(() => {
    dispatch(getAllUserOrders({ dateFilter, orderStatus }));
  }, [dateFilter, orderStatus]);
  const year = new Date().getFullYear();

  return (
    <>
      <div className="w-[100%] bg-white rounded-md lg:p-8 sm:px-20 xs:px-10 p-4">
        <div className="flex justify-between items-center">
          <h1 className="lg:text-3xl md:text-[1.7rem] text-[1.4rem]  font-default-font-family text-semibold">
            My Orders
          </h1>
          <div className="flex gap-2">
            <select
              name="dateFilter"
              className="p-3 border-2 border-[#EBF6F9] rounded-md outline-none"
              onChange={(e) => {
                setDateFilter(Number(e.target?.value));
              }}
            >
              <option value={year}>{year}</option>
              <option value={year - 1}>{year - 1}</option>
              <option value={year - 2}>{year - 2}</option>
              <option value={year - 3}>Older</option>
            </select>

            <select
              name="statusFilter"
              className="p-3 me-2 border-2 border-[#EBF6F9] cursor-pointer rounded-md outline-none"
              onChange={(e) => setOrderStatus(e.target.value)}
            >
              <option value="all">All</option>
              <option value={OrderStatus.PENDING}>Pending</option>
              <option value={OrderStatus.CONFIRMED}>Confirmed</option>
              <option value={OrderStatus.DELIVERED}>Delivered</option>
            </select>
          </div>
        </div>

        {userOrders?.isLoading && <Loader />}
        {userOrders?.error && <ErrorPage />}

        <div className=" grid xl:grid-cols-2 my-5 gap-5 max-h-[55vh] overflow-y-scroll no-scrollbar">
          {userOrders.data?.length! < 1 ? (
            <div className=" col-span-12  flex justify-center items-center font-default-font-family text-[#757575] text-[2rem] h-[43vh] w-full">
              No orders to show!🥱
            </div>
          ) : (
            userOrders.data?.map((item: any) => (
              <OrderCards key={item._id} item={item} />
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default UserOrderComponent;

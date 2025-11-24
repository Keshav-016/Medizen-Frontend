import { FaRegTrashAlt } from "react-icons/fa";
import SwitchButton from "../../../../components/SwitchButton";
import handleConfirmAlert from "../../../../utils/ConfirmTemplate";
import { deleteFromCustomerList } from "../../../../features/adminAllCustomersSlice";
import { blockUser } from "../../../../features/adminAllCustomersSlice";
import { CustomerInterface } from "../../../../interfaces/customerInterface";
import { useAppDispatch, useAppSelector } from "../../../../app/store";

const CustomerData = () => {
  const dispatch = useAppDispatch();
  const allCustomers = useAppSelector((state) => state.adminAllCustomer.data);
  const handleBlock = (checked: boolean, userId: string) => {
    dispatch(blockUser({ userId: userId, checked: checked }));
  };
  const handleCustomerDelete = async (id: string) => {
    handleConfirmAlert(
      "question",
      "Delete User?",
      "Are you sure you want to delete this user",
      "Yes",
      () => dispatch(deleteFromCustomerList(id))
    );
  };

  return (
    <div className="flex flex-col">
      {allCustomers
        ? allCustomers.map((item: CustomerInterface) => {
          return (
            <div
              className="grid grid-cols-6 text-[0.95rem] ps-5 border-t"
              key={item?._id}
            >
              <div className="pt-4 truncate">{item?.name}</div>
              <div className="pt-4">
                {!item?.phone  ? "---" : item?.phone}
              </div>
              <div className="py-4 col-span-3 me-10">
                {!item?.addresses[0]?.address?.area 
                  ? "---"
                  : item?.addresses[0]?.address?.building +
                  ", " +
                  item?.addresses[0]?.address?.area +
                  ", " +
                  item?.addresses[0]?.address?.city +
                  ", " +
                  item?.addresses[0]?.address?.state +
                  ", " +
                  item?.addresses[0]?.address?.pincode}
              </div>
              <div className=" flex gap-5 md:gap-10 mx-auto">
                <SwitchButton
                  checkedStatus={!item?.isBlocked}
                  handleChange={(e: any) =>
                    handleBlock(e.target.checked, item?._id)
                  }
                />
                <button onClick={() => handleCustomerDelete(item?._id)}>
                  <FaRegTrashAlt className="text-[1.3rem]" />
                </button>
              </div>
            </div>
          );
        })
        : ""}
    </div>
  );
};

export default CustomerData;

import { FC, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../app/store";
import { UserCartInterface } from "../interfaces/AddToCartInterface";
import { updateInitailState } from "../features/userCartSlice";

interface AddToCartBtnInterface {
  id: string;
  handleIncreaseItem: () => void;
  handleNewCartItem: () => void;
  handleDecreaseItem: () => void;
}

const AddToCartBtn: FC<AddToCartBtnInterface> = ({
  id,
  handleIncreaseItem,
  handleNewCartItem,
  handleDecreaseItem,
}) => {
  const dispatch = useAppDispatch();
  const userCart = useAppSelector((state) => state.userCart.userCart);
  const user = useAppSelector((state) => state.user.data);
  const findIndex = userCart?.findIndex(
    (ele: UserCartInterface) => ele?.medicineId?._id === id
  );

  useEffect(() => {
    !user && dispatch(updateInitailState());
  }, []);

  return (
    <div className="py-3 rounded-b-lg h-[50px] bg-white border">
      {findIndex === -1 ? (
        <div className="flex justify-center">
          <button
            onClick={handleNewCartItem}
            className="text-[#1444EF] font-medium text-[1rem] w-[100%]"
          >
            Add To cart
          </button>
        </div>
      ) : (
        <div className="flex justify-center items-center gap-5">
          <button
            className="border-[0.1rem] border-[#E0E0E0] px-2 rounded-sm font-medium text-[1rem]"
            onClick={handleDecreaseItem}
          >
            -
          </button>
          <div className="font-medium text-[1rem]">
            {userCart[findIndex]?.quantity}
          </div>
          <button
            className="border-[0.1rem] border-[#E0E0E0] px-2 rounded-sm font-medium text-[1rem]"
            onClick={handleIncreaseItem}
          >
            +
          </button>
        </div>
      )}
    </div>
  );
};

export default AddToCartBtn;

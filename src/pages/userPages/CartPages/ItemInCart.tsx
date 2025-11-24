import { FC } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { deleteSingelCartItem } from "../../../features/userCartSlice";
import { updateItemQty } from "../../../features/userCartSlice";
import { useState } from "react";
import notFound from "../../../assets/images/not_found.jpg";
import { useAppDispatch, useAppSelector } from "../../../app/store";
import { MedicineInterface } from "src/interfaces/medicineInterface";

interface ItemInCartInterface {
  item: MedicineInterface;
  qty: number | string;
}

const ItemInCart: FC<ItemInCartInterface> = ({ item, qty }) => {
  const dispatch = useAppDispatch();

  const getImageUrl = () => {
    const imageUrl = item?.images?.[0];
    if (!imageUrl || typeof imageUrl !== "string") {
      return `${import.meta.env.VITE_API_BASE_URL}images/medicine/default.png`;
    }

    const imageName = imageUrl.includes("http")
      ? imageUrl.split("/").pop()
      : imageUrl;

    return `${import.meta.env.VITE_API_BASE_URL}images/medicine/${imageName}`;
  };

  const [image, _setImage] = useState(getImageUrl());
  const user = useAppSelector((state) => state.user);

  const handleDeleteCartItem = (item: MedicineInterface) => {
    dispatch(deleteSingelCartItem({ item, user }));
  };

  const handleQuantityChange = async (value: number | string) => {
    const productObj = {
      medicineId: item,
      quantity: value,
    };
    dispatch(updateItemQty({ productObj, user }));
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const imgElement = e.target as HTMLImageElement;
    imgElement.src = notFound;
  };

  return (
    <div className=" bg-cart-card-bg my-3 rounded-md flex flex-col md:flex-row lg:justify-between justify-center p-4 gap-3 ">
      <div className="bg-white rounded-md w-[70px] h-[70px]">
        <img
          src={`${image}`}
          onError={handleError}
          className="w-full h-full aspect-square object-contain hover:cursor-pointer hover:scale-[110%] p-1 sm:px-2"
        />
      </div>
      <div className="md:w-[70%] w-[90%] flex flex-col ">
        <h1 className=" font-default-font-family">{item?.name}</h1>
        <h2 className="text-[0.8rem] text-text-grey">
          <span>By</span>{" "}
          <span className=" underline">
            {item?.manufacturerName?.toUpperCase()}
          </span>
        </h2>
        <h2 className="text-[0.9rem] text-text-grey md:my-2">
          {item?.packSizeLabel}
        </h2>
        <div className="flex flex-col lg:flex-row justify-start lg:gap-10 gap-2 items-start">
          <h2 className=" font-default-font-family font-medium">
            ₹{item?.price}
            <sup>*</sup>
          </h2>
          <h2 className="text-[0.8rem]">Tomorrow, before 10:00 pm</h2>
        </div>
      </div>
      <div className="flex md:flex-col flex-row justify-between items-center">
        <button
          onClick={() => {
            handleDeleteCartItem(item);
          }}
          className=" md:text-[1.2rem] text-[1rem]"
        >
          <FaRegTrashAlt />
        </button>
        <div className="bg-white px-2 py-1 rounded-md ">
          <select
            className=" outline-none"
            defaultValue={qty}
            onChange={(e) => handleQuantityChange(e.target.value)}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ItemInCart;

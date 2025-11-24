import { GoTriangleRight } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { FC, useEffect, useState } from "react";
import { Address, UserInfoInterface } from "./UserAddress";
import {
  MedicineDataInterface,
  MedicineIdInterface,
} from "../interfaces/AddToCartInterface";
import { UserApplicationClient } from "../config/axiosInstance";
import ROUTES from "../utils/routes";

export interface OrderCardsInterface {
  item: {
    address?: Address;
    location?: Location;
    medicines?: {
      _id?: string;
      medicineId: MedicineDataInterface;
      quantity: number;
    }[];
    prescriptions?: string[];
    status?: string;
    userId?: UserInfoInterface;
    _id?: string;
    createdAt?: string;
  };
}

const OrderCards: FC<OrderCardsInterface> = ({ item }) => {
  let total = 0;
  const navigate = useNavigate();
  const [userOrderOffers, setUserOrderOffers] = useState([]);

  item.medicines?.map((meds) => {
    total = total + Number(meds?.medicineId?.price);
    total = parseFloat(total.toFixed(2));
  });

  const handleOrderPreview = (id: string, status: string) => {
    if (status === "pending") {
      navigate(`${ROUTES.CUSTOMER.PROFILE.CURRENT_ORDER}?id=${id}`);
    } else {
      navigate(`${ROUTES.CUSTOMER.PROFILE.VIEW_ORDER}?id=${id}`);
    }
  };
  const handleReorder = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    try {
      e.stopPropagation();
      await UserApplicationClient.put("cart/reorder-item", {
        cartArr: item.medicines,
      });
      navigate("/customer/cart");
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getAllPharmacistOffer(item?._id!);
  }, []);

  const getAllPharmacistOffer = async (id: string) => {
    try {
      const rawData = await UserApplicationClient.get(
        `quotation/get-offers?orderId=${id}`
      );
      setUserOrderOffers(rawData.data.data);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div
      className=" cursor-pointer flex flex-col rounded-lg border-[0.1rem] bg-[#f5f5f5] w-[100%] mx-auto min-h-[250px] "
      onClick={() => {
        handleOrderPreview(item?._id!, item?.status!);
      }}
    >
      <div className="flex flex-col  justify-between p-5 font-default-font-family">
        <div className="flex items-center justify-between">
          {item?.status === "pending" && (
            <div className="lg:px-2 lg:py-1 p-1  bg-[#E47917] text-white rounded-md text-[0.8rem]">
              {item?.status.toUpperCase()}
            </div>
          )}
          {item?.status === "confirmed" && (
            <div className="lg:px-2 lg:py-1 p-1 bg-[#C6791F] text-white rounded-md text-[0.8rem]">
              {item?.status.toUpperCase()}
            </div>
          )}
          {item?.status === "delivered" && (
            <div className="lg:px-2 lg:py-1 p-1 bg-[#1DAD23] text-white rounded-md text-[0.8rem]">
              {item?.status.toUpperCase()}
            </div>
          )}
          <div>{item?.createdAt?.slice(0, 10)}</div>
        </div>

        <div className=" max-h-[200px] overflow-y-scroll no-scrollbar">
          <div>
            <ul className="my-2 ">
              {item?.medicines?.map(
                (meds: MedicineIdInterface): JSX.Element => (
                  <li key={meds._id} className=" flex items-center gap-2">
                    <GoTriangleRight />
                    {meds?.medicineId?.name}
                  </li>
                )
              )}
            </ul>
          </div>
          <div className="flex gap-3 p-5 py-2 flex-wrap">
            {item?.prescriptions?.map((prescription: string, index: number) => (
              <div key={index} className="relative group">
                <img
                  className="w-20 h-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 object-cover shadow-sm transition-all duration-300 hover:shadow-md hover:scale-105 hover:border-blue-300"
                  src={`${import.meta.env.VITE_API_BASE_URL}images/${prescription}`}
                  alt="Prescription Image"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/placeholder-prescription.png";
                  }}
                />
                {/* Badge indicator */}
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center shadow-md">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className=" bg-[#E5EAF1] flex justify-between mt-auto p-5 lg:text-[1.2rem] text-[1rem]  font-medium rounded-b-md h-[70px]">
        {item?.medicines?.length! > 0 && <span>₹{total}</span>}
        {item?.status === "pending" && (
          <span className="italic text-[#8e8888] font-light text-[1rem] ms-auto ">
            {userOrderOffers?.length} Offers
          </span>
        )}
        {item?.status === "delivered" && (
          <button
            onClick={(e) => {
              handleReorder(e);
            }}
            className=" bg-[#D32F2F] px-4 py-1 text-[0.9rem] rounded-md text-white"
          >
            Reorder
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderCards;

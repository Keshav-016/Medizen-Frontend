import React, { FC } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import { deliveryAddress } from "../features/userAddressSlice";
import handleConfirmAlert from "../utils/ConfirmTemplate";
import { useState } from "react";
import { addNewOrder } from "../features/userFinalOrderSlice";
import { Link, useNavigate } from "react-router-dom";
import {
  getCartItems,
  userCartStateInterface,
} from "../features/userCartSlice";
import { useAppDispatch, useAppSelector } from "../app/store";
import { MedicineDataInterface } from "src/interfaces/AddToCartInterface";
import { notify } from "../utils/ToastNotify";
import ROUTES from "../utils/routes";

export interface UserAddressInterface {
  files: File[];
  total?: number;
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
}

export interface Address {
  area: string;
  building: string;
  city: string;
  country: string;
  pincode: string;
  state: string;
  _id?: string;
}

export interface Location {
  coordinates: [number, number];
  type?: string;
}

export interface UserAddressDataInterface {
  address?: Address;
  createdAt?: string;
  location?: Location;
  phone?: string;
  receiverName?: string;
  type?: string;
  updatedAt?: string;
  userId?: string;
  _id?: string;
}

export interface UserInfoInterface {
  addressId: string;
  createdAt: string;
  email: string;
  image: string;
  isBlocked: boolean;
  name: string;
  updatedAt: string;
  _id: string;
  phone?: string;
}

interface UserStateDataInterface {
  isLoading: boolean;
  data: UserInfoInterface;
  isError: boolean;
}

export interface UserAddressState {
  isLoading: boolean;
  isError: Boolean;
  data: UserAddressDataInterface[];
  deliveryAddress: UserAddressDataInterface | undefined;
}

interface ProductListState {
  isLoading: boolean;
  isError: Boolean;
  data: MedicineDataInterface[];
  total: number;
}

export interface ViewingOrderInterface {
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
}

interface UserOrdersStateInterface {
  data: [];
  viewingOrder: ViewingOrderInterface[];
  totalPendingOrders: number;
}

export interface StateInterface {
  userAddress: UserAddressState;
  user: UserStateDataInterface;
  userCart: userCartStateInterface;
  currentItem: {};
  product: ProductListState;
  userOrders: UserOrdersStateInterface;
}

const UserAddress: FC<UserAddressInterface> = ({ files, total, setFiles }) => {
  const allUserAddress = useAppSelector((state) => state.userAddress.data);
  let cartItems = useAppSelector((state) => state.userCart.userCart);
  cartItems = cartItems?.length
    ? cartItems
    : JSON.parse(localStorage.getItem("cartArray")!);
  const user = useAppSelector((state) => state.user);
  const [path, _setPath] = useState(window.location.pathname);
  const [open, setOpen] = useState(false);
  const [includeCart, setIncludeCart] = useState<number>(1);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const handleModal = () => {
    handleConfirmAlert(
      "question",
      "Please Confirm Your Order",
      "",
      "Yes, Confirm",
      handleFileUpload
    );
  };
  const userDeliveryAddress = useAppSelector(
    (state) => state.userAddress.deliveryAddress
  );
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const handleDeliveryAddress = (item: UserAddressDataInterface) => {
    dispatch(deliveryAddress(item._id));
  };

  const handleCartModal = () => {
    if (allUserAddress?.length < 1) {
      navigate(ROUTES.CUSTOMER.ADDRESS_MAP);
      return;
    }
    handleConfirmAlert(
      "info",
      "Please Confirm Your Order",
      "",
      "Yes, Confirm",
      handleFileUpload
    );
  };

  const handleCart = () => {
    console.log(user.data);
    if (!user.data) {
      handleConfirmAlert(
        "info",
        "",
        "Please Login to continue",
        "Login",
        () => {
          navigate(ROUTES.CUSTOMER_LOGIN);
        }
      );
      return;
    } else {
      if (cartItems.length < 1) {
        notify("Cannot place empty order");
        return;
      } else {
        handleCartModal();
      }
    }
  };

  const handleFileUpload = async (): Promise<void> => {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("prescription", files[i]);
    }
    formData.append("includeCart", includeCart.toString());
    formData.append("addressId", userDeliveryAddress?._id!);
    dispatch(
      addNewOrder({
        formData,
        updateCartItem: () => {
          dispatch(getCartItems());
        },
        continueShopping: () => {
          navigate(ROUTES.CUSTOMER.MEDS);
        },
        viewOrder: () => {
          navigate(ROUTES.CUSTOMER.PROFILE.ORDER);
        },
      })
    );
    setFiles([]);
  };

  const DrawerList = (
    <Box sx={{ width: 280 }} role="presentation" onClick={toggleDrawer(false)}>
      <Box
        sx={{ width: 280 }}
        role="presentation"
        onClick={toggleDrawer(false)}
      >
        {allUserAddress?.length > 0 ? (
          <>
            <List>
              <div className="flex font-default-font-family justify-start ms-4 align-center mt-5">
                Saved Addresses
              </div>
              {allUserAddress?.map((item: UserAddressDataInterface) => (
                <div
                  key={item._id}
                  className="text-[#000000] text-[0.7rem] m-3 p-4 border-[0.08rem] rounded-md"
                  onClick={() => {
                    handleDeliveryAddress(item);
                  }}
                >
                  <h1 className=" font-default-font-family text-[0.9rem] text-black font-semibold ">
                    {item.type} Address
                  </h1>
                  <h1 className="text-[#737A83]">{item.receiverName}</h1>
                  <div className="text-[#737A83]">
                    {item?.address?.building} , {item?.address?.area},
                    {item?.address?.city},{item?.address?.state},
                    {item?.address?.country},<br />
                    Pin-{item?.address?.pincode}{" "}
                  </div>
                  <h1 className="text-[#737A83]">+91 {item.phone}</h1>
                </div>
              ))}
            </List>
            <Link to={ROUTES.CUSTOMER.ADDRESS_MAP}>
              <div className=" flex items-center justify-center text-[#1444ef] text-[0.9rem] underline cursor-pointer">
                +Add New Address
              </div>
            </Link>
          </>
        ) : (
          <div
            onClick={() => {
              navigate(ROUTES.CUSTOMER.ADDRESS_MAP);
            }}
            className=" flex items-center justify-center text-[#1444ef] text-[0.9rem] underline cursor-pointer"
          >
            +Add New Address
          </div>
        )}
      </Box>
    </Box>
  );

  const handleIncludeCartChange = () => {
    setIncludeCart(Number(!Boolean(includeCart)));
  };

  return (
    <>
      {path !== ROUTES.CUSTOMER.PRESCRIPTION ? (
        <h1 className="text-[1.1rem] font-normal font-default-font-family">
          Total MRP : ₹<span className="font-semibold">{total}</span>
        </h1>
      ) : (
        <div className=" flex ">
          <input
            type="checkbox"
            checked={Boolean(includeCart)}
            onClick={handleIncludeCartChange}
          />
          <span className=" ms-2 text-gray-500 text-[0.9em]">
            {" "}
            Include items from cart?
          </span>
        </div>
      )}
      <div className="sm:w-[35%] w-[100%] lg:w-[100%] flex justify-center items-center">
        <button
          onClick={path !== ROUTES.CUSTOMER.PRESCRIPTION ? handleCart : handleModal}
          className="w-[100%] bg-[#1444EF] border border-[#1444EF] text-white lg:p-3 p-[0.4rem] font-default-font-family hover:bg-transparent hover:text-[#1444EF] lg:rounded-md rounded-sm lg:text-normal text-[0.8rem] "
        >
          Create Order
        </button>
      </div>
      {allUserAddress?.length < 1 && (
        <div
          className=" text-[#1444ef] mx-auto mt-4 underline"
          onClick={() => {
            navigate(ROUTES.CUSTOMER.ADDRESS_MAP);
          }}
        >
          Add new address
        </div>
      )}

      {allUserAddress.length >= 1 && (
        <div className=" flex flex-col gap-3  rounded-md">
          <div className="text-[#000000] border-[0.08rem] rounded-md p-2 text-[0.9rem]">
            <h1 className=" font-default-font-family text-[1rem] text-black font-medium ">
              {userDeliveryAddress?.type} Address
            </h1>
            <h1 className="text-[#737A83]">
              {userDeliveryAddress?.receiverName}
            </h1>
            <div className="text-[#737A83]">
              {`${userDeliveryAddress?.address?.building + ", " + userDeliveryAddress?.address?.area + ", " + userDeliveryAddress?.address?.city + ", " + userDeliveryAddress?.address?.state + ", " + userDeliveryAddress?.address?.country}`}
              <div>{"Pin: " + userDeliveryAddress?.address?.pincode}</div>
            </div>
            <h1 className="text-[#737A83]">
              Phone: +91 {userDeliveryAddress?.phone}
            </h1>
          </div>

          <Button
            sx={{
              color: "#1444ef",
              textTransform: "none",
              textDecoration: "underline",
            }}
            onClick={toggleDrawer(true)}
          >
            Change Address
          </Button>
          <Drawer open={open} onClose={toggleDrawer(false)}>
            {DrawerList}
          </Drawer>
        </div>
      )}
    </>
  );
};

export default UserAddress;

import { FaCartShopping, FaRegUser } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import deleteAccount from "../utils/deleteAccount";
import { useState, useEffect } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import Menu from "@mui/material/Menu";
import Box from "@mui/material/Box";
import Logo from "./Logo";
import { getAllUserOrders } from "../features/userFinalOrderSlice";
import { fetchProductLists } from "../features/productSlice";
import {
  fetchAllUserAddress,
  deliveryAddress,
} from "../features/userAddressSlice";
import { useNavigate } from "react-router-dom";
import handleConfirmAlert from "../utils/ConfirmTemplate";
import { notify } from "../utils/ToastNotify";
import { getCartItems } from "../features/userCartSlice";
import { fetchUserByToken } from "../features/userSlice";
import { io } from "socket.io-client";
import { useAppDispatch, useAppSelector } from "../app/store";
import { UserAddressDataInterface } from "./UserAddress";
import { setLocalStorageCart } from "../utils/updateCartHelper";
import defaultProfile from "../assets/images/Image.jpg";
import { baseURL } from "../config/axiosInstance";
import ROUTES from "../utils/routes";
import { SlHandbag } from "react-icons/sl";
import { FiUserX } from "react-icons/fi";
import { GrLogout } from "react-icons/gr";

const token = localStorage.getItem("token") || sessionStorage.getItem("token");
const userSocket = io(baseURL, { query: { token } });

export default function NavbarDefault() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const allUserAddress = useAppSelector((state) => state.userAddress.data);
  const userDeliveryAddress = useAppSelector(
    (state) => state.userAddress.deliveryAddress
  );
  const userOrdersTotal = useAppSelector(
    (state) => state.userOrders.totalPendingOrders
  );
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const isMenuOpen = Boolean(anchorEl);
  const [currentAddress, setCurrentAddress] = useState("");
  const [open, setOpen] = useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const [searchedName, setSearchedName] = useState<string>("");
  const [debounceValue, setDebounceValue] = useState<string>("");
  const userDetails = useAppSelector((state) => state.user);
  const cartArr = JSON.parse(localStorage.getItem("cartArray")!);
  const cartItems = useAppSelector((state) => state.userCart.userCart);

  useEffect(() => {
    dispatch(
      fetchProductLists({
        page: 0,
        searchedMedicine: searchedName.trim(),
      })
    );
  }, [searchedName]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchedName(debounceValue);
    }, 1000);
    return () => clearTimeout(timeout);
  }, [debounceValue]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const long = position.coords.longitude;
          placesApi({ lat, long });
        },
        (error) => {
          // notify("Error getting user location:", NotifyTypeEnum.ERROR);
          console.log(error);
        }
      );
    } else {
      notify("Geolocation is not supported by this browser.");
    }
  }, []);

  const fetchAddress = async () => {
    dispatch(fetchAllUserAddress());
  };

  const setHandleLogouts = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    navigate(ROUTES.CUSTOMER_LOGIN);
    notify("You have been logged out ");
  };

  const handleLogout = () => {
    handleConfirmAlert(
      "question",
      "medigen",
      "Are you sure you want to logout?",
      "Yes",
      setHandleLogouts
    );
    navigate(ROUTES.CUSTOMER.BASE);
  };

  const handleDeliveryAddress = (item: UserAddressDataInterface) => {
    dispatch(deliveryAddress(item._id));
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetchAddress();
      dispatch(fetchUserByToken());
      dispatch(getCartItems());
      dispatch(getAllUserOrders({ dateFilter: 2024, orderStatus: "all" }));
      setLocalStorageCart();
    }
  }, []);

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const placesApi = async (userLocation: any) => {
    try {
      const response = await axios.get(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${userLocation!.lat}&longitude=${userLocation!.long}&localityLanguage=en`
      );
      let address = " ";
      response.data.localityInfo.administrative
        .reverse()
        .forEach((ele: { name: string; [key: string]: any }) => {
          address += ele.name + ", ";
        });
      setCurrentAddress(address);
    } catch (error) {
      console.error("There was an error while fetching places:", error);
    }
  };

  const DrawerList = (
    <div onClick={toggleDrawer(false)} className=" w-[300px]">
      <div className="m-5 font-medium text-[1.2rem]">Saved Addresses</div>
      {allUserAddress?.map((item: any) => (
        <div
          key={item._id}
          className="text-[#000000] text-[0.7rem] m-3 p-4 border-[0.08rem] rounded-md cursor-pointer"
          onClick={() => {
            handleDeliveryAddress(item);
          }}
        >
          <div className="text-[#737A83]">
            <h1 className=" text-[0.9rem] text-black  font-medium ">
              {item.type} Address
            </h1>
            <h1>{item.receiverName}</h1>
            {item.address.area +
              ", " +
              item.address.building +
              ", " +
              item.address.city +
              ", " +
              item.address.state}{" "}
            ,{item.address.state} , {item.address.country}
            <div>Pin: {item.address.pincode}</div>
            <h1>Phone: +91 {item.phone}</h1>
          </div>
        </div>
      ))}
      <div
        onClick={() => {
          navigate(ROUTES.CUSTOMER.ADDRESS_MAP);
        }}
        className=" flex items-center justify-center text-[#1444ef] text-[0.9rem] underline cursor-pointer"
      >
        +Add New Address
      </div>
    </div>
  );

  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
    >
      <Link to={ROUTES.CUSTOMER.PROFILE.PROFILE_COMPONENT}>
        <MenuItem onClick={handleMenuClose} style={{ padding: "5px 20px" }}>
          <FaRegUser />
          <span style={{ marginLeft: "10px" }}>Profile</span>
        </MenuItem>
      </Link>

      <Link to={ROUTES.CUSTOMER.PROFILE.ORDER}>
        <MenuItem onClick={handleMenuClose} style={{ padding: "5px 20px" }}>
          <SlHandbag />
          <span style={{ marginLeft: "10px" }}>My Orders</span>
        </MenuItem>
      </Link>

      <Link to="/">
        <MenuItem
          onClick={() => {
            deleteAccount();
            handleMenuClose;
          }}
          style={{ padding: "5px 20px" }}
        >
          <FiUserX />
          <span style={{ marginLeft: "10px" }}>Delete Account</span>
        </MenuItem>
      </Link>

      <MenuItem onClick={handleMenuClose} style={{ padding: "5px 20px" }}>
        <GrLogout />
        <Button
          sx={{
            color: "black",
            textAlign: "start",
            textTransform: "none",
            fontSize: "1rem",
            padding: "0px",
          }}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </MenuItem>
    </Menu>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        sx={{
          display: "flex",
          justifyContent: "center",
          background:
            location.pathname === ROUTES.CUSTOMER.BASE ? "#EBF6F9" : "#FFFFFF",
          height: "85px",
          boxShadow: 0,
          margin: "auto",
        }}
      >
        <Toolbar
          sx={{ maxWidth: "1440px", width: "100%", marginInline: "auto" }}
        >
          <div className="flex gap-5">
            <div
              className=" xs:block cursor-pointer"
              onClick={() => navigate(ROUTES.CUSTOMER.BASE)}
            >
              <Logo />
            </div>

            <div>
              <div
                className="hidden cursor-pointer lg:block relative"
                onClick={toggleDrawer(true)}
              >
                <span className=" text-[#8e8c8c] text-[0.8rem] font-medium hover:cursor-pointer">
                  Delivery to:
                </span>
                <div className=" flex text-black font-medium text-[0.8rem] text-nowrap overflow-hidden items-center ">
                  {allUserAddress.length < 1 ? (
                    <span className="overflow-x-hidden w-[170px] ">
                      {currentAddress}
                    </span>
                  ) : (
                    <span className=" overflow-x-hidden w-[170px]">
                      {userDeliveryAddress?.address?.building +
                        ", " +
                        userDeliveryAddress?.address?.area +
                        ", " +
                        userDeliveryAddress?.address?.city +
                        ", " +
                        userDeliveryAddress?.address?.country}
                    </span>
                  )}

                  {userDetails.data !== null && (
                    <RiArrowDropDownLine
                      onClick={toggleDrawer(true)}
                      className="text-[1.5rem] cursor-pointer"
                    />
                  )}
                </div>
              </div>
              <Drawer open={open} onClose={toggleDrawer(false)}>
                {DrawerList}
              </Drawer>
            </div>
          </div>
          {location.pathname === ROUTES.CUSTOMER.MEDS ? (
            <input
              type={"text"}
              className="flex-1 border border-grey px-5 py-2 rounded-md font-default-font-family mx-6 2xl:mx-20 outline-none text-black hidden xl:flex "
              placeholder="search medicines"
              onChange={(e) => {
                setDebounceValue(e.target.value);
              }}
            />
          ) : (
            <Box sx={{ flexGrow: 1 }} />
          )}
          {/* cart */}
          <div
            onClick={() => navigate(ROUTES.CUSTOMER.CART)}
            className="me-3 sm:me-6 pt-1 ms-auto xl:ms-0"
          >
            <div className=" relative flex justify-center items-center gap-3 hover:cursor-pointer">
              <FaCartShopping className="text-black text-[26px] sm:text-3xl" />
              {cartArr?.length || cartItems?.length ? (
                <span className="absolute left-4 sm:left-5 bottom-5 bg-[#D32F2F] flex text-[11px] font-semibold w-[20px] h-[20px] justify-center items-center rounded-[50%] text-white">
                  {!userDetails.data ? cartArr?.length : cartItems?.length}
                </span>
              ) : (
                ""
              )}
            </div>
          </div>
          {userDetails.data ? (
            <div className="flex">
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "20px",
                }}
              >
                {/* pending orders */}
                <div className="hidden sm:block">
                  <div
                    onClick={() => navigate(ROUTES.CUSTOMER.PROFILE.ORDER)}
                    className="border rounded-md py-2 px-3 bg-[#cbe4eb] flex justify-center items-center gap-2 hover:cursor-pointer"
                  >
                    <span
                      style={{ fontFamily: "archivo" }}
                      className="text-black font-semibold hidden sm:block"
                    >
                      Pending Orders
                    </span>
                    <span className=" bg-[#D32F2F] flex text-[0.9rem] font-semibold w-[20px] h-[20px]  justify-center items-center m-auto rounded-[50%] text-white">
                      {userOrdersTotal}
                    </span>
                  </div>
                </div>
                {/* profile & name */}
                <div
                  className=" flex justify-center gap-2 items-center cursor-pointer"
                  onClick={(event) => {
                    setAnchorEl(event.currentTarget);
                  }}
                >
                  <img
                    className="bg-[#f5f5f5] w-[30px] sm:w-[40px] aspect-square rounded-[50%] object-contain"
                    onError={({ currentTarget }) => {
                      currentTarget.onerror = null;
                      currentTarget.src = defaultProfile;
                    }}
                    src={
                      userDetails.data?.image
                        ? `${import.meta.env.VITE_API_BASE_URL}/images/profile/${
                            userDetails.data.image.includes("http")
                              ? userDetails.data.image.split("/").pop()
                              : userDetails.data.image
                          }`
                        : defaultProfile
                    }
                    alt="userImage"
                  />
                  <span className="hover:cursor-pointer text-black block text-[0.9rem] font-semibold truncate max-w-[50px] sm:max-w-[100px]">
                    {userDetails.data!.name?.toUpperCase() || "User"}
                  </span>
                </div>
              </Box>
            </div>
          ) : (
            <Link to={ROUTES.CUSTOMER_LOGIN}>
              <div className=" font-default-font-family text-black text-[1rem] font-bold">
                SignIn
              </div>
            </Link>
          )}
        </Toolbar>
      </AppBar>
      {renderMenu}
    </Box>
  );
}
export { userSocket };

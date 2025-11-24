import React, { useState, useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import { MdKeyboardArrowDown } from "react-icons/md";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container from "@mui/material/Container";
import MenuItem from "@mui/material/MenuItem";
import Logo from "./Logo";
import {
  fetchPharmacistDetails,
  logOut,
} from "../features/pharmacistDetailsSlice";
import { Link, useNavigate } from "react-router-dom";
import { fetchFinalOrders } from "../features/orderSlice";
import { fetchQuotations } from "../features/quotationsSlice";
import handleConfirmAlert from "../utils/ConfirmTemplate";
import { io } from "socket.io-client";
import { useAppDispatch, useAppSelector } from "../app/store";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";
import { notify } from "../utils/ToastNotify";
import { baseURL } from "../config/axiosInstance";
import defaultProfile from "../assets/images/Image.jpg";
import { GiHamburgerMenu } from "react-icons/gi";
import ROUTES from "../utils/routes";

const settings = ["Profile", "Logout"];
const token = sessionStorage.getItem("token") || localStorage.getItem("token");
const pharmaSocket = io(baseURL, { query: { token } });

function PharmacistNav() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [quotationAccepted, setQuotationAccepted] = useState(false);
  const orderViewFilter = useAppSelector(
    (state) => state?.orders?.filterOrderBy
  );
  const pharmacist = useAppSelector((state) => state.pharmacist.data);
  const [width, setWidth] = useState(window.innerWidth);

  pharmaSocket.on("quotationAccepted", () => {
    pharmacist && setQuotationAccepted(true);
  });
  pharmaSocket.on("orderPlaced", () => {
    pharmacist && dispatch(fetchQuotations());
  });

  useEffect(() => {
    const handleWindowResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowResize);
    return () => window.removeEventListener("resize", handleWindowResize);
  }, []);

  useEffect(() => {
    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token");
    token && dispatch(fetchPharmacistDetails());
  }, []);

  useEffect(() => {
    if (pharmacist) {
      const data = {
        startDate: orderViewFilter?.dateRange?.startDate,
        endDate: orderViewFilter?.dateRange?.endDate,
        status: orderViewFilter.orderViewFilter,
      };
      dispatch(fetchFinalOrders(data));
    }
  }, [quotationAccepted]);

  useEffect(() => {
    if (pharmacist) {
      const data = {
        startDate: orderViewFilter?.dateRange?.startDate,
        endDate: orderViewFilter?.dateRange?.endDate,
        status: orderViewFilter.orderViewFilter,
      };
      dispatch(fetchFinalOrders(data));
      dispatch(fetchQuotations());
    }
    // if (!localStorage.getItem("token") && !sessionStorage.getItem("token")) {
    //   navigate("/pharma-login");
    // }
  }, [pharmacist]);

  const [anchorElUser, setAnchorElUser] = useState<HTMLDivElement | null>(null);
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = (item: string) => {
    setAnchorElUser(null);
    if (item === "Logout") {
      handleConfirmAlert(
        "question",
        "Medigen",
        "Are you sure you want to log out!",
        "Logout",
        () =>
          dispatch(
            logOut({
              redirect: () => {
                navigate(ROUTES.PHARMACIST_LOGIN);
                notify("Logged out successfully!", NotifyTypeEnum.SUCCESS);
              },
            })
          )
      );
    } else navigate("/pharmacist/profile");
  };
  const handleSignInClick = () => {
    navigate(ROUTES.PHARMACIST_LOGIN);
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "white" }}>
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{ justifyContent: "space-between", height: "80px" }}
        >
          <div className="flex sm:gap-16">
            <Link to={ROUTES.PHARMACIST.BASE}>
              <Logo />
            </Link>
            {location && pharmacist && (
              <div className="flex-col hidden sm:flex">
                <span className="text-[0.9rem]  text-text-grey">
                  Pharmacy Location
                </span>
                <div className=" flex font-default-font-family text-black font-medium text-[0.8rem] text-nowrap overflow-hidden items-center">
                  <p className="overflow-x-hidden w-[170px] cursor-pointer">
                    {pharmacist?.pharmacy?.address?.address?.building}
                    {pharmacist?.pharmacy?.address?.address?.area}
                    {pharmacist?.pharmacy?.address?.address?.pincode}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div className=" grow-0">
            {pharmacist ? (
              <div title="Open settings">
                <div
                  onClick={handleOpenUserMenu}
                  className="hover:bg-transparent p-0 cursor-pointer"
                >
                  {width > 1024 ? (
                    <div className=" flex gap-1 justify-center items-center">
                      <img
                        className="bg-[#f5f5f5] w-[35px] h-[35px] rounded-[50%] object-contain"
                        onError={({ currentTarget }) => {
                          currentTarget.onerror = null;
                          currentTarget.src = defaultProfile;
                        }}
                        src={
                          pharmacist?.image
                            ? `${baseURL}images/${
                                pharmacist.image.includes("http")
                                  ? pharmacist.image.split("/").pop()
                                  : pharmacist.image
                              }`
                            : defaultProfile
                        }
                        alt="pharmacistImage"
                      />
                      <span className=" text-[1rem] text-black">
                        {pharmacist?.name}
                      </span>
                      <span>
                        <MdKeyboardArrowDown
                          color="black"
                          className="text-[15px]"
                        />
                      </span>
                    </div>
                  ) : (
                    <GiHamburgerMenu color="#184883" fontSize="1.5rem" />
                  )}
                </div>
              </div>
            ) : (
              <button onClick={handleSignInClick} className="text-black">
                Sign In
              </button>
            )}
            <Menu
              sx={{ mt: "45px", marginLeft: "auto" }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElUser)}
              onClose={() => setAnchorElUser(null)}
            >
              {settings.map((item) => (
                <MenuItem
                  key={item}
                  onClick={() => {
                    handleCloseUserMenu(item);
                  }}
                >
                  <Typography
                    textAlign="center"
                    paddingLeft={4}
                    paddingRight={4}
                  >
                    {item}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </div>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default PharmacistNav;
export { pharmaSocket };

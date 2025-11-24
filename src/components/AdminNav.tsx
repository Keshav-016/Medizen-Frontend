import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { fetchAdminDetails } from "../features/adminDetailsSlice";
import handleConfirmAlert from "../utils/ConfirmTemplate";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useAppDispatch, useAppSelector } from "../app/store";
import { notify } from "../utils/ToastNotify";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";
import defaultProfile from "../assets/images/Image.jpg";
import ROUTES from "../utils/routes";

const pages = [
  { name: "Customer", route: ROUTES.ADMIN.CUSTOMERS },
  { name: "All orders", route: ROUTES.ADMIN.ORDERS },
  { name: "Medicines", route: ROUTES.ADMIN.MEDICINES },
  { name: "Pharmacies", route: ROUTES.ADMIN.PHARMACIES },
];

const biggerScreenSettings = [
  { name: "Dashboard", route: ROUTES.ADMIN.PROFILE.EDIT },
  { name: "Logout" },
];

const smallerScreenSetting = [
  { name: "Profile", route: ROUTES.ADMIN.PROFILE.EDIT },
  { name: "Reset Password", route: ROUTES.ADMIN.PROFILE.PASSWORD },
  { name: "Logout" },
];

function AdminNav() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = useState<HTMLButtonElement | null>(
    null
  );
  const [anchorElUser, setAnchorElUser] = useState<HTMLButtonElement | null>(
    null
  );
  const [currPage, setCurrPage] = useState<string>(window.location.pathname);
  const [width, setWidth] = useState(window.innerWidth);
  const adminData = useAppSelector((state) => state.admin.data);
  const handleOpenNavMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const [settings, setSettings] =
    useState<
      ({ name: string; route: string } | { name: string; route?: undefined })[]
    >();
  useEffect(() => {
    width > 1024
      ? setSettings(biggerScreenSettings)
      : setSettings(smallerScreenSetting);
  }, [width]);

  const handleLinkClick = (route: string) => {
    setCurrPage(route);
    navigate(route);
    handleCloseNavMenu();
  };

  const handleLinkClickSm = (route: string) => {
    setCurrPage(route);
    navigate(route);
    handleCloseNavMenu();
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const logoutFunction = () => {
    handleConfirmAlert(
      "question",
      "",
      "Are you sure you want to logout?",
      "Logout",
      () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        navigate(ROUTES.ADMIN_LOGIN);
        notify("Successfully logged out", NotifyTypeEnum.SUCCESS);
      }
    );
  };

  const handleCloseUserMenu = (setting: { name: string; route?: string }) => {
    if (!setting!.route) {
      logoutFunction();
      setAnchorElUser(null);
      return;
    }
    navigate(setting!.route);
    setAnchorElUser(null);
  };

  useEffect(() => {
    dispatch(fetchAdminDetails());
  }, []);

  useEffect(() => {
    const handleWindowResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowResize);
    return () => window.removeEventListener("resize", handleWindowResize);
  }, []);

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          boxShadow: "0",
          background: "#fff",
          display: "flex",
          top: 0,
          left: 0,
          zIndex: 10,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              height: "80px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Typography>
              <Box
                sx={{
                  display: {
                    xs: "flex",
                    md: "none",
                    color: "#174883",
                  },
                }}
              >
                <IconButton
                  size="large"
                  aria-label="account of current user"
                  aria-controls="menu-appbar"
                  aria-haspopup="true"
                  onClick={handleOpenNavMenu}
                  color="inherit"
                >
                  <MenuIcon />
                </IconButton>
                <Menu
                  id="menu-appbar"
                  anchorEl={anchorElNav}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                  }}
                  open={Boolean(anchorElNav)}
                  onClose={handleCloseNavMenu}
                  sx={{
                    display: { xs: "block", md: "none" },
                  }}
                >
                  {pages.map((page) => (
                    <MenuItem
                      key={page.name}
                      onClick={() => handleLinkClickSm(page.route)}
                      sx={
                        currPage === page.route
                          ? {
                              color: "#174883",
                              fontWeight: "600",
                              borderBottom: "2px solid #174883",
                              borderRadius: 0,
                              fontSize: "0.9rem",
                            }
                          : {
                              color: "black",
                              fontWeight: "600",
                              borderBottom: "2px solid #174883",
                              borderRadius: 0,
                              fontSize: "0.9rem",
                            }
                      }
                    >
                      <Typography textAlign="center">{page.name}</Typography>
                    </MenuItem>
                  ))}
                </Menu>
              </Box>

              <Link to={ROUTES.ADMIN.CUSTOMERS}>
                <Typography
                  variant="h6"
                  noWrap
                  component="a"
                  sx={{
                    display: { xs: "none", md: "flex" },
                    marginRight: "auto",
                  }}
                  onClick={() => setCurrPage(ROUTES.ADMIN.CUSTOMERS)}
                >
                  <Logo />
                </Typography>
              </Link>
            </Typography>

            <Link to={ROUTES.ADMIN.CUSTOMERS}>
              <Typography
                variant="h5"
                noWrap
                component="a"
                sx={{
                  mr: 2,
                  display: { xs: "flex", md: "none" },
                  flexGrow: 1,
                }}
              >
                <Logo />
              </Typography>
            </Link>

            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                justifyContent: "end",
                marginRight: "5rem",
                gap: "1rem",
              }}
            >
              {pages.map((page) => (
                <Button
                  style={{ textTransform: "none" }}
                  key={page.name}
                  sx={
                    currPage === page.route
                      ? {
                          color: "#174883",
                          fontWeight: "600",
                          borderBottom: "2px solid #174883",
                          borderRadius: 0,
                          fontSize: "0.9rem",
                        }
                      : {
                          color: "black",
                          fontWeight: "600",
                          borderRadius: 0,
                          fontSize: "0.9rem",
                          borderBottom: "2px solid #fff",
                        }
                  }
                  onClick={() => {
                    handleLinkClick(page.route);
                  }}
                >
                  {page.name}
                </Button>
              ))}
            </Box>

            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Open settings">
                <IconButton
                  className="flex justify-center items-center gap-1"
                  onClick={handleOpenUserMenu}
                  sx={{ "&:hover": { backgroundColor: "transparent" }, p: 0 }}
                >
                  {/* <img
                    className="bg-[#f5f5f5] w-[40px] h-[40px] rounded-[50%] object-contain"
                    onError={({ currentTarget }) => {
                      currentTarget.onerror = null;
                      currentTarget.src = defaultProfile;
                    }}
                    src={
                      adminData?.image ? `${adminData?.image}` : defaultProfile
                    }
                    alt="adminImage"
                  /> */}

                  <img
                    className="bg-[#f5f5f5] w-[30px] sm:w-[40px] aspect-square rounded-[50%] object-contain"
                    onError={({ currentTarget }) => {
                      currentTarget.onerror = null;
                      currentTarget.src = defaultProfile;
                    }}
                    src={
                      adminData?.image
                        ? `${import.meta.env.VITE_API_BASE_URL}/images/profile/${
                            adminData?.image.includes("http")
                              ? adminData?.image.split("/").pop()
                              : adminData?.image
                          }`
                        : defaultProfile
                    }
                    alt="adminImage"
                  />

                  <span className=" text-[1rem] font-default-font-family  font-bold  text-black">
                    {adminData?.name}
                  </span>
                  <RiArrowDropDownLine size={"35px"} color="black" />
                </IconButton>
              </Tooltip>

              <Menu
                sx={{ mt: "45px" }}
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
                {settings?.map((setting) => (
                  <MenuItem
                    key={setting.name}
                    onClick={() => {
                      handleCloseUserMenu(setting);
                      setCurrPage(window.location.pathname);
                    }}
                  >
                    <Typography textAlign="center">{setting.name}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}
export default AdminNav;

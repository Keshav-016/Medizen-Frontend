import { IoMdLogOut } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { checkProfilePictureType } from "../validators/validatZod";
import handleConfirmAlert from "../utils/ConfirmTemplate";
import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import { notify } from "../utils/ToastNotify";
import defaultProfile from "../assets/images/Image.jpg";
import { useAppSelector } from "../app/store";
import ROUTES from "../utils/routes";

export interface UserProfileInterface {
  previewProfile?: string | null;
  profileImg?: File | null | string;
  setProfileImg?: Dispatch<SetStateAction<File | null | string>>;
  setPreviewProfile?: Dispatch<SetStateAction<null | string>>;
}

const UserProfileSideBar: FC<UserProfileInterface> = ({
  setProfileImg,
  previewProfile,
  setPreviewProfile,
}) => {
  const [currPage, setCurrPage] = useState(window.location.pathname);
  const user = useAppSelector((state) => state.user);
  const navigate = useNavigate();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const selectedValue = event.target.value;
    navigate(selectedValue);
  };

  const updateImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files![0];
    if (file) {
      setProfileImg && setProfileImg(file);
      setPreviewProfile && setPreviewProfile(URL.createObjectURL(file));
      const resFile = checkProfilePictureType.safeParse({
        profImg: file,
      });
      if (!resFile.success) {
        notify("Only .jpg, .png and .jpeg format are suppoted!");
        return;
      }
    }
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
  };

  const profileSettings = [
    {
      name: "Edit Profile",
      route: ROUTES.CUSTOMER.PROFILE.PROFILE_COMPONENT,
    },
    {
      name: "Manage Address",
      route: ROUTES.CUSTOMER.PROFILE.ADDRESS,
    },
  ];

  const ordersSettings = [
    {
      name: "My Orders",
      route: ROUTES.CUSTOMER.PROFILE.ORDER,
    },
  ];

  const handleRoutes = (item: string) => {
    setCurrPage(item);
    navigate(item);
  };

  useEffect(() => {
    setCurrPage(window.location.pathname);
  }, [window.location.pathname]);

  return (
    <>
      <div className="lg:flex gap-10 flex-col justify-center  ">
        <div className=" flex justify-between flex-col gap-3">
          <div className="flex gap-1 lg:justify-center justify-between items-center   ">
            <div className="flex xs:flex-row flex-col gap-1 lg:justify-between sm:w-[100%] ">
              <img
                className="bg-[#e4e4e4] xxl:w-[150px] xxl:h-[150px] w-[100px] h-[100px] rounded-[50%] object-contain"
                onError={({ currentTarget }) => {
                  currentTarget.onerror = null;
                  currentTarget.src = defaultProfile;
                }}
                src={
                  previewProfile
                    ? previewProfile
                    : user.data?.image
                      ? `${import.meta.env.VITE_API_BASE_URL}/images/profile/${
                          user.data.image.includes("http")
                            ? user.data.image.split("/").pop()
                            : user.data.image
                        }`
                      : defaultProfile
                }
                alt="userImage"
              />

              <div className="flex justify-center items-center flex-col gap-2">
                <span className=" font-default-font-family xl:text-[0.7rem] text-[0.8rem]  text-center text-[#737A83] ">
                  Allowed file types:
                  <div className=" font-default-font-family text-black m-0 leading-3">
                    png, jpg, jpeg
                  </div>
                </span>
                <label
                  htmlFor="files"
                  className="text-[0.7rem] font-default-font-family text-[#1444ef] border-[0.02rem] border-[#1444ef] rounded-sm  px-2  cursor-pointer"
                >
                  Browse
                </label>
                <input
                  type="file"
                  id="files"
                  className=" hidden my-5 rounded-md p-1 text-center text-[0.7rem]"
                  onChange={(e) => {
                    updateImage(e);
                  }}
                />
              </div>
            </div>
            <div className=" block lg:hidden">
              <form>
                <select
                  className=" text-sm rounded-lg p-2.5 font-default-font-family w-[110px]"
                  onChange={handleChange}
                >
                  <option value="/customer/user-profile">Edit Profie</option>
                  <option value="/customer/user-profile/address">
                    Manage Address
                  </option>
                  <option value="/customer/user-profile/order">
                    My Orders
                  </option>
                </select>
              </form>
            </div>
          </div>
        </div>
        <div className="lg:flex hidden flex-col gap-40 justify-between">
          <div className="lg:flex flex-col font-default-font-family gap-2 ">
            <h1 className="text-[1.2rem] font-medium">Profile Settings</h1>

            <div className="flex flex-col justify-between gap-5">
              <div className="flex flex-col">
                {profileSettings.map((item) => (
                  <h2
                    key={item.name}
                    onClick={() => {
                      handleRoutes(item.route);
                    }}
                    className={`${currPage === item.route ? "text-[0.9rem] text-blue-700 font-medium hover:cursor-pointer" : "text-[0.9rem] text-[#737A83] font-medium hover:cursor-pointer"}`}
                  >
                    {item.name}
                  </h2>
                ))}
              </div>

              <div className="flex flex-col font-default-font-family gap-2">
                <h1 className="text-[1.2rem] font-medium">Orders</h1>
                <div className="flex flex-col">
                  {ordersSettings.map((item) => (
                    <h2
                      key={item.name}
                      onClick={() => {
                        handleRoutes(item.route);
                      }}
                      className={`${currPage === item.route ? "text-[0.9rem] text-blue-700 font-medium hover:cursor-pointer" : "text-[0.9rem] text-[#737A83] font-medium hover:cursor-pointer"}`}
                    >
                      {item.name}
                    </h2>
                  ))}
                </div>
              </div>
            </div>

            <div
              className=" lg:flex gap-1 justify-start items-center  font-default-font-family mt-20 hover:cursor-pointer w-fit"
              onClick={handleLogout}
            >
              <span>
                <IoMdLogOut
                  style={{
                    fontSize: "1.3rem",
                    rotate: "-90deg",
                  }}
                />
              </span>
              <span className=" cursor-pointer">Logout</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfileSideBar;

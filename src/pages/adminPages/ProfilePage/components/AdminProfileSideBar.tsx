import { IoMdLogOut } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { FC, useState } from "react";
import handleConfirmAlert from "../../../../utils/ConfirmTemplate";
import { baseURL } from "../../../../config/axiosInstance";
import { notify } from "../../../../utils/ToastNotify";
import { useAppSelector } from "../../../../app/store";
import { NotifyTypeEnum } from "../../../../enum/notifyTypeEnum";
import defaultProfile from "../../../../assets/images/Image.jpg";
import { PharmacistProfileSideBarInterface } from "../../../../pages/pharmacistPages/ProfilePage/component/PharmacistProfileSideBar";
import { checkProfilePictureType } from "../../../../validators/validatZod";

const AdminProfileSideBar: FC<PharmacistProfileSideBarInterface> = ({
  previewProfile,
  setPreviewProfile,
  setProfileImg,
}) => {
  const dropdownEle = [
    {
      heading: "Profile Settings",
      name: "Edit Profile",
      route: "/admin/admin-profile/edit",
    },
    {
      heading: "Password",
      name: "Reset Password",
      route: "/admin/admin-profile/password",
    },
  ];

  const navigate = useNavigate();
  const [currPage, setCurrPage] = useState<string>(window.location.pathname);
  const adminData = useAppSelector((state) => state.admin.data);

  const handleAdminLogout = () => {
    handleConfirmAlert(
      "question",
      "",
      "Are you sure you want to logout?",
      "Logout",
      () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        navigate("/admin-login");
        notify("Successfully logged out", NotifyTypeEnum.SUCCESS);
      }
    );
  };

  const handleAdminRoute = (item: { route: string }) => {
    setCurrPage(item.route);
    navigate(item.route);
  };

  const updateImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImg && setProfileImg(file);
      setPreviewProfile && setPreviewProfile(URL.createObjectURL(file));
      const resFile = checkProfilePictureType.safeParse({ profImg: file });
      if (!resFile.success) {
        notify("Only .jpg, .png, and .jpeg formats are supported!");
      }
    }
  };

  return (
    <div className="flex gap-10 flex-col justify-center p-3 ">
      <div className=" flex justify-between flex-col gap-3">
        <div className="flex gap-1 justify-between items-center">
          <div className="flex xs:flex-row flex-col gap-1 lg:justify-between xl:w-[100%] ">
            <img
              className="bg-[#e4e4e4] xxl:w-[150px] xxl:h-[150px] w-[100px] h-[100px] rounded-[50%] object-contain"
              onError={({ currentTarget }) => {
                currentTarget.onerror = null;
                currentTarget.src = defaultProfile;
              }}
              src={
                previewProfile
                  ? previewProfile
                  : adminData?.image
                    ? `${baseURL}/images/profile/${
                        adminData.image.includes("http")
                          ? adminData.image.split("/").pop()
                          : adminData.image
                      }`
                    : defaultProfile
              }
              alt="image"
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
                onChange={updateImage}
                type="file"
                id="files"
                className=" hidden my-5 rounded-md p-1 text-center text-[0.7rem]"
              />
            </div>
          </div>

          <div className=" block lg:hidden">
            <form className="">
              <select
                className=" text-sm rounded-lg p-2.5 font-default-font-family w-[110px]"
                onChange={(event) => {
                  navigate(event.target.value);
                }}
              >
                <option value="/admin/admin-profile/edit">Edit Profie</option>
                <option value="/admin/admin-profile/password">
                  Reset Password
                </option>
              </select>
            </form>
          </div>
        </div>
      </div>

      <div className="lg:flex hidden flex-col gap-40 justify-between">
        <div className="lg:flex flex-col font-default-font-family gap-2 ">
          {dropdownEle.map((item) => (
            <div
              key={item.name}
              onClick={() => {
                handleAdminRoute(item);
              }}
              className="hover:cursor-pointer"
            >
              <h3 className="text-[16px] ">{item.heading}</h3>
              <h3
                className={`${currPage === item.route ? "text-[0.9rem] text-blue-700 font-medium " : "text-[0.9rem] text-[#737A83] font-medium"}`}
              >
                {item.name}
              </h3>
            </div>
          ))}
        </div>

        <div
          className=" lg:flex gap-1 justify-start items-center cursor-pointer  font-default-font-family "
          onClick={handleAdminLogout}
        >
          <span>
            <IoMdLogOut style={{ fontSize: "1.2rem", rotate: "-90deg" }} />
          </span>
          <span>Logout</span>
        </div>
      </div>
    </div>
  );
};

export default AdminProfileSideBar;

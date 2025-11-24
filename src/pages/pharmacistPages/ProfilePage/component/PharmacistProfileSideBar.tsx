import { IoMdLogOut } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { Dispatch, FC, SetStateAction } from "react";
import { logOut } from "../../../../features/pharmacistDetailsSlice";
import handleConfirmAlert from "../../../../utils/ConfirmTemplate";
import { notify } from "../../../../utils/ToastNotify";
import { useAppDispatch, useAppSelector } from "../../../../app/store";
import { NotifyTypeEnum } from "../../../../enum/notifyTypeEnum";
import defaultProfile from "../../../../assets/images/Image.jpg";
import { checkProfilePictureType } from "../../../../validators/validatZod";
import ROUTES from "../../../../utils/routes";
import { baseURL } from "../../../../config/axiosInstance";

export interface PharmacistProfileSideBarInterface {
  previewProfile?: string | null;
  profileImg?: File | null;
  setProfileImg?: Dispatch<SetStateAction<string | File | null>>;
  setPreviewProfile?: Dispatch<SetStateAction<null | string>>;
}

const PharmacistProfileSideBar: FC<PharmacistProfileSideBarInterface> = ({
  previewProfile,
  setPreviewProfile,
  setProfileImg,
}) => {
  const pharmacist = useAppSelector((state) => state.pharmacist.data);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    handleConfirmAlert(
      "question",
      "Are you Sure You want to Logout!",
      "",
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
    <div className=" flex flex-col justify-center gap-3">
      <div className="flex ">
        <div className="flex flex-row justify-between w-[100%] items-centers ">
          <img
            className="bg-[#e4e4e4] xxl:w-[150px] xxl:h-[150px] w-[100px] h-[100px] rounded-[50%] object-contain"
            onError={({ currentTarget }) => {
              currentTarget.onerror = null;
              currentTarget.src = defaultProfile;
            }}
            src={
              previewProfile
                ? previewProfile
                : pharmacist?.image
                  ? `${baseURL}images/${
                      pharmacist.image.includes("http")
                        ? pharmacist.image.split("/").pop()
                        : pharmacist.image
                    }`
                  : defaultProfile
            }
            alt="image"
          />

          <div className="flex flex-col gap-2 justify-center items-center">
            <span className=" text-center text-[0.8rem] text-[#737A83] ">
              Allowed file types:
              <div className=" text-black m-0 leading-3">png, jpg, jpeg</div>
            </span>
            <label
              htmlFor="files"
              className="text-[0.7rem] text-[#1444ef] border-[0.02rem] border-[#1444ef] rounded-sm  px-2 text-center  cursor-pointer"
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
      </div>
      <div className="lg:flex flex-col gap-40 justify-between ">
        <div className="flex flex-col gap-2 ">
          <h1 className="text-[1.1rem] font-medium hidden lg:block mt-10">
            Profile Settings
          </h1>
          <Link to={ROUTES.PHARMACIST.PROFILE.PROFILE_COMPONENT}>
            <h2 className=" text-button text-[0.9rem]">Edit profile</h2>
          </Link>
        </div>

        <div
          className="hidden lg:flex gap-1 justify-start items-center  cursor-pointer"
          onClick={handleLogout}
        >
          <span>
            <IoMdLogOut style={{ fontSize: "1.3rem", rotate: "-90deg" }} />
          </span>
          <span>Logout</span>
        </div>
      </div>
    </div>
  );
};

export default PharmacistProfileSideBar;

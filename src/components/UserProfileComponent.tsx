import { useEffect } from "react";
import { updateUserDetails } from "../features/userSlice";
import { useAppDispatch, useAppSelector } from "../app/store";
import GlobalSubmitButton from "./GlobalSubmitButton";
import GlobalInput from "./GlobalInput";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { customerProfileSchema } from "../interfaces/Forms/CustomeForms";
import defaultProfile from "../assets/images/Image.jpg";
import { baseURL } from "../config/axiosInstance";
import { notify } from "../utils/ToastNotify";
import { checkProfilePictureType } from "../validators/validatZod";
import { useOutletContext } from "react-router-dom";
import { UserProfileInterface } from "./UserProfileSideBar";

const UserProfileComponent = () => {
  const method = useForm({
    resolver: yupResolver(customerProfileSchema),
  });
  const { profileImg, previewProfile, setProfileImg, setPreviewProfile } =
    useOutletContext<UserProfileInterface>();

  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  const handleSaveDetails = (data: {
    name?: string;
    email?: string;
    phone?: string;
  }) => {
    const formData = new FormData();
    data.name && formData.append("name", data.name);
    data.email && formData.append("email", data.email);
    data.phone && formData.append("phone", data.phone);
    formData.append("profile", profileImg!);
    dispatch(updateUserDetails(formData));
  };

  useEffect(() => {
    if (user.data) {
      method.reset({
        name: user.data.name,
        email: user.data.email,
        phone: user.data.phone,
      });
    }
  }, [user.data, method]);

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

  return (
    <div className="w-[100%] bg-white rounded-md lg:p-5 p-4 h-[100%]">
      <div className=" flex flex-col xs:flex-row xs:justify-between mb-5 gap-3">
        <h1 className="text-3xl font-default-font-family text-semibold">
          Profile
        </h1>
        <div className=" lg:hidden flex flex-row items-center gap-3 ">
          <img
            className="bg-[#e4e4e4] w-[100px] h-[100px] rounded-[50%] object-contain"
            onError={({ currentTarget }) => {
              currentTarget.onerror = null;
              currentTarget.src = defaultProfile;
            }}
            src={
              previewProfile
                ? previewProfile
                : user?.image
                  ? `${baseURL}/images/profile/${
                      user.image.includes("http")
                        ? user.image.split("/").pop()
                        : user.image
                    }`
                  : defaultProfile
            }
            alt="image"
          />

          <div className="flex flex-col gap-3">
            <span className=" text-[0.8rem] text-[#737A83] ">
              Allowed file types:
              <div className=" text-black m-0 leading-3">png, jpg, jpeg</div>
            </span>
            <label
              htmlFor="files"
              className="text-[0.7rem] text-[#1444ef] border-[0.02rem] border-[#1444ef] rounded-md  px-2  text-center cursor-pointer"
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

      <FormProvider {...method}>
        <form onSubmit={method.handleSubmit(handleSaveDetails)}>
          <GlobalInput
            name="name"
            inputLabel="Full Name"
            placeholder="Enter Your Full Name Here"
          />
          <GlobalInput
            name="email"
            inputLabel="Email Address"
            placeholder="example@gmail.com"
          />
          <GlobalInput
            name="phone"
            inputLabel="Phone Number"
            placeholder="Enter Your Phone Number Here"
          />
          <div className="lg:w-[30%] md:w-[50%] sm:w-[50%] flex justify-end py-10 ms-auto ">
            <GlobalSubmitButton />
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default UserProfileComponent;

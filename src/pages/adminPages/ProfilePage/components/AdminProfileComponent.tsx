import { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { updateAdminData } from "../../../../features/adminDetailsSlice";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormProvider, useForm } from "react-hook-form";
import { adminProfileSchema } from "../../../../interfaces/Forms/AdminForms";
import GlobalSubmitButton from "../../../../components/GlobalSubmitButton";
import GlobalInput from "../../../../components/GlobalInput";
import { useAppSelector, useAppDispatch } from "../../../../app/store";
import defaultProfile from "../../../../assets/images/Image.jpg";
import { checkProfilePictureType } from "../../../../validators/validatZod";
import { notify } from "../../../../utils/ToastNotify";
import { baseURL } from "../../../../config/axiosInstance";
import { useOutletContext } from "react-router-dom";
import { PharmacistProfileSideBarInterface } from "src/pages/pharmacistPages/ProfilePage/component/PharmacistProfileSideBar";

const AdminProfileComponent = () => {
  const dispatch = useAppDispatch();
  const adminUser = useAppSelector((state) => state.admin.data);

  const { previewProfile, setPreviewProfile, setProfileImg, profileImg } =
    useOutletContext<PharmacistProfileSideBarInterface>();

  const updateAdminDetails = async (
    data: {
      phone?: string | undefined;
      name?: string | undefined;
      address?: string | undefined;
      email: string;
    },
    e: React.BaseSyntheticEvent<object, any, any> | undefined
  ) => {
    e && e.preventDefault();

    const formData = new FormData();
    const updatedData = {
      ...adminUser,
      ...data,
    };
    formData.append("name", updatedData.name);
    formData.append("phone", updatedData.phone);
    formData.append("email", updatedData.email);
    formData.append("profile", profileImg!);
    dispatch(updateAdminData(formData));
  };

  const method = useForm({
    resolver: yupResolver(adminProfileSchema),
  });

  useEffect(() => {
    if (adminUser) {
      method.reset({
        name: adminUser.name,
        email: adminUser.email,
        phone: adminUser.phone,
      });
    }
  }, [adminUser, method]);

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
    <>
      <div className="w-[100%] bg-white rounded-md lg:p-5 p-4  h-[100%]">
        <div className=" flex justify-between flex-col xs:flex-row gap-3 my-5">
          <h2 className="text-[1.5rem] font-default-font-family font-medium">
            Profile
          </h2>
          <div className=" lg:hidden flex  gap-1 justify-between items-center">
            <div className="flex flex-row gap-1 justify-between w-[100%] ">
              <img
                className="bg-[#e4e4e4] xxl:w-[150px] xxl:h-[150px] w-[100px] h-[100px] rounded-[50%] object-contain"
                onError={({ currentTarget }) => {
                  currentTarget.onerror = null;
                  currentTarget.src = defaultProfile;
                }}
                src={
                  previewProfile
                    ? previewProfile
                    : adminUser?.image
                      ? `${baseURL}/images/profile/${
                          adminUser.image.includes("http")
                            ? adminUser.image.split("/").pop()
                            : adminUser.image
                        }`
                      : defaultProfile
                }
                alt="image"
              />

              <div className="flex justify-center items-center flex-col gap-2  text-[0.8rem] ">
                <span className=" text-center text-[#737A83] ">
                  Allowed file types:
                  <div className="  text-black">png, jpg, jpeg</div>
                </span>
                <label
                  htmlFor="files"
                  className=" text-[#1444ef] border-[0.02rem] border-[#1444ef] rounded-sm  px-2  cursor-pointer"
                >
                  Browse
                </label>
                <input
                  type="file"
                  id="files"
                  className=" hidden my-5 rounded-md"
                  onChange={(e) => {
                    updateImage(e);
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <FormProvider {...method}>
          <form
            className="mt-4"
            onSubmit={method.handleSubmit((data, e) =>
              updateAdminDetails(data, e)
            )}
          >
            <GlobalInput
              inputLabel="Admin Name"
              name="name"
              type="text"
              placeholder="Edward Cross"
            />

            <GlobalInput
              inputLabel="Admin EmailId"
              name="email"
              type="email"
              readOnly
              placeholder="example@mail.com"
            />

            <GlobalInput
              inputLabel="Admin Phone Number"
              name="phone"
              type="tel"
              placeholder="1234567890"
            />

            <div className="lg:w-[30%] md:w-[50%] sm:w-[50%] flex justify-end py-10 ms-auto ">
              <GlobalSubmitButton />
            </div>
          </form>
        </FormProvider>
      </div>
    </>
  );
};

export default AdminProfileComponent;

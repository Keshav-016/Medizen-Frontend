import Button from "../../../../components/Button";
import React, { FC, useEffect, useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { updatePharmacistDetails } from "../../../../features/pharmacistDetailsSlice";
import {
  checkEmail,
  checkName,
  checkPhoneNumber,
  checkProfilePictureType,
} from "../../../../validators/validatZod";
import { useAppDispatch, useAppSelector } from "../../../../app/store";
import { PharmacistProfileSideBarInterface } from "./PharmacistProfileSideBar";
import { baseURL } from "../../../../config/axiosInstance";
import defaultProfile from "../../../../assets/images/Image.jpg";
import { notify } from "../../../../utils/ToastNotify";

const PharmacistProfileComponent: FC<
  PharmacistProfileSideBarInterface
> = () => {
  const { profileImg, previewProfile, setProfileImg, setPreviewProfile } =
    useOutletContext<PharmacistProfileSideBarInterface>();
  const dispatch = useAppDispatch();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const pharmacist = useAppSelector((state) => state.pharmacist.data);
  const [name, setName] = useState<string | undefined>(undefined);
  const [email, setEmail] = useState<string | undefined>(undefined);
  const [phone, setPhone] = useState<string | undefined>(undefined);
  const [errorName, setErrorName] = useState<string | undefined>(undefined);
  const [errorEmail, setErrorEmail] = useState<string | undefined>(undefined);
  const [errorPhone, setErrorPhone] = useState<string | null>(null);

  useEffect(() => {
    setName(pharmacist?.name!);
    setPhone(pharmacist?.phone);
    setEmail(pharmacist?.email);
  }, [pharmacist]);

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

  const updateDetails = async () => {
    const formData = new FormData();
    nameRef.current?.value && formData.append("name", nameRef.current.value);
    phoneRef.current?.value && formData.append("phone", phoneRef.current.value);
    emailRef.current?.value && formData.append("email", emailRef.current.value);
    if (profileImg instanceof File || typeof profileImg === "string") {
      formData.append("profile", profileImg);
    }
    dispatch(updatePharmacistDetails(formData));
  };

  return (
    <div className="w-[100%] bg-white rounded-md lg:p-5 p-4 h-[100%]">
      <div className=" flex justify-between">
        <h2 className="text-[1.4rem] font-medium">Profile</h2>
        <div className="flex lg:hidden gap-1 lg:justify-center justify-between items-center">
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
        </div>
      </div>

      <form className="mt-4">
        <div className="flex flex-col gap-1 py-2">
          <p className=" font-default-font-family text-text-grey text-[0.8rem]">
            Registered Pharmacy Name
          </p>
          <input
            readOnly
            placeholder={"Holy Cross Pharmacy"}
            type={"text"}
            value={pharmacist?.pharmacy?.name}
            className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md bg-[#f5f5f5] text-[grey]"
          />
        </div>

        <div className="flex flex-col gap-1 py-2 h-[5rem]">
          <p className=" font-default-font-family text-text-grey text-[0.8rem]">
            Pharmacist Name <sup>*</sup>
          </p>
          <input
            value={name}
            type="text"
            placeholder="Jhon Doe"
            ref={nameRef}
            onChange={() => {
              const resName = checkName.safeParse({
                name: nameRef.current?.value,
              });
              resName.success
                ? setErrorName("")
                : setErrorName(
                    resName?.error?.issues.map((err) => err.message)[0]
                  );
              setName(nameRef.current?.value);
            }}
            className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
          />
          {errorName !== "" ? (
            <span className=" text-red ms-auto text-[0.65rem]">
              <span className=" flex justify-center items-center gap-[2px]">
                {errorName}
              </span>
            </span>
          ) : (
            ""
          )}
        </div>

        <div className="flex flex-col gap-1 py-2">
          <p className=" font-default-font-family text-text-grey text-[0.8rem]">
            Registration No
          </p>
          <input
            readOnly
            placeholder={"PK012312453"}
            type={"text"}
            value={pharmacist?.pharmacy?.registration_no}
            className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md bg-[#f5f5f5] text-[grey]"
          />
        </div>
        <div className="flex flex-col gap-1 py-2">
          <p className=" font-default-font-family text-text-grey text-[0.8rem]">
            Email Address
          </p>
          <input
            ref={emailRef}
            type={"email"}
            placeholder={"edwardcross@infomail.com"}
            value={email}
            onChange={() => {
              const resEmail = checkEmail.safeParse({
                email: emailRef.current?.value,
              });
              resEmail.success
                ? setErrorEmail("")
                : setErrorEmail(
                    resEmail?.error?.issues.map((err) => err.message)[0]
                  );
              setEmail(emailRef.current?.value);
            }}
            className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
          />
          {errorName !== "" ? (
            <span className=" text-red ms-auto text-[0.65rem]">
              <span className=" flex justify-center items-center gap-[2px]">
                {errorEmail}
              </span>
            </span>
          ) : (
            ""
          )}
        </div>

        <div className="flex flex-col gap-1 py-2 h-[5rem] mb-3">
          <p className=" font-default-font-family text-text-grey text-[0.8rem]">
            Mobile Number<sup>*</sup>
          </p>
          <input
            value={phone}
            type="text"
            placeholder="1234567890"
            ref={phoneRef}
            onChange={() => {
              const resPhone = checkPhoneNumber.safeParse({
                phone: phoneRef.current?.value,
              });
              resPhone.success
                ? setErrorPhone("")
                : setErrorPhone(
                    resPhone.error.issues.map((err) => err.message)[0]
                  );
              setPhone(phoneRef.current?.value);
            }}
            className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
          />
          {errorPhone !== "" ? (
            <span className=" text-red ms-auto text-[0.65rem]">
              {errorPhone}
            </span>
          ) : (
            <span>{""}</span>
          )}
        </div>

        <div className="flex flex-col gap-1 py-2">
          <div className="flex justify-between">
            <p className=" font-default-font-family text-text-grey text-[0.8rem]">
              Password
            </p>
            <Link to="change-password">
              <span className="font-default-font-family text-violet-700 cursor-pointer text-[0.8rem]">
                change Password
              </span>
            </Link>
          </div>
          <input
            readOnly
            type={"Password"}
            value={"xxxxxxxxxxxx"}
            className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md bg-[#f5f5f5] text-[grey] "
          />
        </div>

        <div className="w-[30%] ms-auto mt-10">
          <Button onClick={updateDetails}>Save Changes</Button>
        </div>
      </form>
    </div>
  );
};

export default PharmacistProfileComponent;

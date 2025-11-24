import { AddressForm } from "./components/AddressForm";
import Map from "./components/Map";
import "mapbox-gl/dist/mapbox-gl.css";
import React, { useState, useRef } from "react";
import AuthenticationTemplate from "../../../components/AuthenticationTemplate";
import Button from "../../../components/Button";
import GenericModal from "../../../components/GenericModal";
import { MdOutlineAdd } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { notify } from "../../../utils/ToastNotify";
import ImageModal from "../../../components/ImageModal";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import {
  checkName,
  checkEmail,
  checkPhoneNumber,
  checkPassword,
  checkPharmacyRegNumber,
  checkFileType,
} from "../../../validators/validatZod";
import showAlert from "../../../components/showAlert";
import { useNavigate } from "react-router-dom";
import { PharmaAddressInterface } from "./components/AutoCompleteInput";
import { UserApplicationClientMedia } from "../../../config/axiosInstance";
import ROUTES from "../../../utils/routes";

interface pharmacistInterface {
  pharmacyName: string;
  registration_no: string;
  name: string;
  phone: string;
  email: string;
  password: string;
}

function RegisterPharma() {
  const [showModel, setShowModal] = useState<boolean>(false);
  const [pharmacistData, setPharmacistData] = useState<pharmacistInterface>({
    pharmacyName: "",
    registration_no: "",
    name: "", phone: "", email: "", password: ""
  });
  const nameRef = useRef<HTMLInputElement | null>(null);
  const pharmaNameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const passRef = useRef<HTMLInputElement | null>(null);
  const regNoRef = useRef<HTMLInputElement | null>(null);
  const confirmPassRef = useRef<HTMLInputElement | null>(null);
  const [page, setPage] = useState<number>(1);

  const [address, setAddress] = useState<PharmaAddressInterface>({
    streetAndNumber: "",
    area: "",
    city: "",
    pincode: "",
    state: "",
    country: "",
    latitude: '',
    longitude: '',
  });
  const [files, setFiles] = useState<string[]>([]);
  const [file, setFile] = useState<string[]>([]);
  const [certificate, setCertificate] = useState<File[]>([]);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [errorName, setErrorName] = useState<string | null>(null);
  const [errorMail, setErrorMail] = useState<string | null>(null);
  const [errorPhone, setErrorPhone] = useState<string | null>(null);
  const [errorPharmaName, setErrorPharmaName] = useState<string | null>(null);
  const [errorPass, setErrorPass] = useState<string | null>(null);
  const [errroConfirmPass, setErrorConfirmPass] = useState<string | null>(null);
  const [erroRegNo, setErrorRegNo] = useState<string | null>(null);
  const [errorFile, setErrorFile] = useState<string | null>(null);
  const navigate = useNavigate();

  const updateCoordinates = (latitude: string, longitude: string) => {
    setAddress({ ...address, latitude, longitude });
  };

  const handlePrescriptionUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (files!.length >= 2)
      notify("You cannot upload more then 2 prescription");
    else {
      setFiles([...files, URL.createObjectURL(e.target.files![0])]);
      setCertificate([...certificate, e.target.files![0]]);
      setFile((prev) => [...prev, e.target.files![0].name]);
    }
    const resFile = checkFileType.safeParse({ fileX: e.target.files![0] });
    resFile.success
      ? setErrorFile("")
      : setErrorFile(resFile.error.issues.map((err) => err.message)[0]);
  };

  const handleItemDelete = (index: number, item: string) => {
    setFiles(files!.filter((_ele, i) => i !== index));
    setCertificate(certificate!.filter((_ele, i) => i !== index));
    setFile(file!.filter((ele) => ele !== item));
  };
  const handleRegistration = async () => {
    const formData = new FormData();
    for (let i = 0; i < certificate!.length; i++) {
      formData.append("certificates", certificate![i]);
    }
    formData.append("pharmacyName", pharmacistData.pharmacyName);
    formData.append("registration_no", pharmacistData.registration_no);
    formData.append("name", pharmacistData.name);
    formData.append("phone", pharmacistData.phone);
    formData.append("email", pharmacistData.email);
    formData.append("password", pharmacistData.password);
    formData.append("building", address.streetAndNumber!);
    formData.append("area", address.area!);
    formData.append("city", address.city!);
    formData.append("pincode", address.pincode!);
    formData.append("state", address.state!);
    formData.append("country", address.country!);
    formData.append("longitude", address.longitude!);
    formData.append("latitude", address.latitude!);

    try {
      await UserApplicationClientMedia.post('user/register-pharmacist', formData);
      showAlert("success", "You have been registered successfully!");
      navigate(ROUTES.PHARMACIST_LOGIN);
    } catch (error: any) {
      notify(error.response.data.message);
    }
  };

  const [eye, setEye] = useState(false);
  const [type, setType] = useState("password");
  const handleEye = () => {
    if (!eye) {
      setType("text");
      setEye(true);
    } else {
      setType("password");
      setEye(false);
    }
  };
  const [eyePass, setEyePass] = useState(false);
  const [typePass, setTypePass] = useState("password");
  const handleEyePass = () => {
    if (!eyePass) {
      setTypePass("text");
      setEyePass(true);
    } else {
      setTypePass("password");
      setEyePass(false);
    }
  };

  return (
    <>
      <AuthenticationTemplate subHeading={"Registration Form"}>
        <div className=" border bg-[#f5f5f5]  w-[100%]  relative">
          <span className=" w-[3px] h-[14px]  bg-white text-[0.6rem] flex justify-center items-center  absolute start-[-2px]  top-[-3px]"></span>
          <span className=" w-[3px] h-[14px]  bg-white text-[0.6rem] flex justify-center items-center  absolute start-[20%]  top-[-3px]"></span>
          <span className=" w-[3px] h-[14px]  bg-white text-[0.6rem] flex justify-center items-center  absolute start-[40%]  top-[-3px]"></span>
          <span className=" w-[3px] h-[14px]  bg-white text-[0.6rem] flex justify-center items-center  absolute start-[60%]  top-[-3px]"></span>
          <span className=" w-[3px] h-[14px]  bg-white text-[0.6rem] flex justify-center items-center  absolute start-[80%]  top-[-3px]"></span>
          <span className=" w-[3px] h-[14px]  bg-white text-[0.6rem] flex justify-center items-center  absolute start-[100%]  top-[-3px]"></span>
          <div
            className={`bg-[#1444ef] h-2 ${page === 1 ? "w-[20%]" : page === 2 ? "w-[40%]" : page === 3 ? "w-[60%]" : page === 4 ? "w-[80%]" : "w-[100%]"}`}
          ></div>
        </div>
        {page === 1 && (
          <>
            <div className="flex flex-col gap-1 py-2 h-[5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Pharmacist Name <sup>*</sup>
              </p>
              <input
                type="text"
                placeholder="Jhon Doe"
                ref={nameRef}
                onChange={(e) => {
                  const resName = checkName.safeParse({
                    name: e.target.value,
                  });
                  resName.success
                    ? setErrorName(null)
                    : setErrorName(
                      resName.error.issues.map((err) => err.message)[0],
                    );
                }}
                className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
              />
              {errorName ? (
                <span className=" text-red ms-auto text-[0.65rem]">
                  <span className=" flex justify-center items-center gap-[2px]">
                    {errorName}
                  </span>
                </span>
              ) : (
                ""
              )}
            </div>

            <div className="flex flex-col gap-1 py-2 h-[5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Email ID <sup>*</sup>
              </p>
              <input
                type="text"
                placeholder="example@mail.com"
                ref={emailRef}
                onChange={(e) => {
                  const resEmail = checkEmail.safeParse({
                    email: e.target.value,
                  });
                  resEmail.success
                    ? setErrorMail(null)
                    : setErrorMail(
                      resEmail.error.issues.map((err) => err.message)[0],
                    );
                }}
                className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
              />
              {errorMail ? (
                <span className=" text-red ms-auto text-[0.65rem]">
                  {errorMail}
                </span>
              ) : (
                <span>{""}</span>
              )}
            </div>

            <div className="mt-5 w-[50%] ms-auto">
              <Button
                onClick={() => {
                  if (!nameRef.current?.value) setErrorName("Feild requied");
                  else if (!emailRef.current?.value) setErrorMail("Feild requied");
                  else if (!errorName && !errorMail) {
                    setPharmacistData({ ...pharmacistData, name: nameRef.current?.value?.trim(), email: emailRef.current?.value?.trim() });
                    setPage(2);
                  }
                }}
              >
                Next
              </Button>
            </div>
          </>
        )}
        {page === 2 && (
          <>
            <div className="flex flex-col gap-1 py-2 h-[5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Mobile Number<sup>*</sup>
              </p>
              <input
                type="tel"
                placeholder="1234567890"
                ref={phoneRef}
                onChange={(e) => {
                  const resPhone = checkPhoneNumber.safeParse({
                    phone: e.target.value,
                  });
                  resPhone.success
                    ? setErrorPhone(null)
                    : setErrorPhone(
                      resPhone.error.issues.map((err) => err.message)[0],
                    );
                }}
                className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
              />
              {errorPhone ? (
                <span className=" text-red ms-auto text-[0.65rem]">
                  {errorPhone}
                </span>
              ) : (
                <span>{""}</span>
              )}
            </div>

            <div className="flex flex-col gap-1 py-2 h-[5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Pharmacy Name<sup>*</sup>
              </p>
              <input
                type="text"
                placeholder="ABC pharmaceutical"
                ref={pharmaNameRef}
                onChange={(e) => {
                  const resPharmaName = checkName.safeParse({
                    name: e.target.value,
                  });
                  resPharmaName.success
                    ? setErrorPharmaName(null)
                    : setErrorPharmaName(
                      resPharmaName.error.issues.map((err) => err.message)[0],
                    );
                }}
                className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
              />
              {errorPharmaName ? (
                <span className=" text-red ms-auto text-[0.65rem]">
                  {errorPharmaName}
                </span>
              ) : (
                <span>{""}</span>
              )}
            </div>

            <div className="mt-5 flex gap-3">
              <Button onClick={() => setPage(1)}> Previous</Button>
              <Button
                onClick={() => {
                  if (!phoneRef.current?.value) setErrorPhone("Feild requied");
                  else if (!pharmaNameRef.current?.value) setErrorPharmaName("Feild requied");
                  else if (!errorPhone && !errorPharmaName) {
                    setPharmacistData({ ...pharmacistData, phone: phoneRef.current?.value?.trim(), pharmacyName: pharmaNameRef.current?.value?.trim() });
                    setPage(3);
                  }
                }}
              >
                Next
              </Button>
            </div>
          </>
        )}
        {page === 3 && (
          <>
            <div className="flex flex-col gap-1 py-2 h-[5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Password<sup>*</sup>
              </p>
              <div className=" flex  justify-between outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md">
                <input
                  type={type}
                  placeholder="m#P52s@ap$V"
                  ref={passRef}
                  onChange={(e) => {
                    const resPassword = checkPassword.safeParse({
                      password: e.target.value,
                    });
                    resPassword.success
                      ? setErrorPass(null)
                      : setErrorPass(
                        resPassword.error.issues.map((err) => err.message)[0],
                      );
                  }}
                  className=" outline-none font-default-font-family w-[100%] "
                />
                {eye ? (
                  <FaRegEye onClick={handleEye} style={{ cursor: "pointer" }} />
                ) : (
                  <FaRegEyeSlash
                    onClick={handleEye}
                    style={{ cursor: "pointer" }}
                  />
                )}
              </div>
              {errorPass ? (
                <span className=" text-red ms-auto text-[0.65rem]">
                  {errorPass}
                </span>
              ) : (
                <span>{""}</span>
              )}
            </div>

            <div className="flex flex-col gap-1 py-2 h-[5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Confirm Password<sup>*</sup>
              </p>
              <div className=" flex  justify-between outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md">
                <input
                  type={typePass}
                  placeholder="m#P52s@ap$V"
                  ref={confirmPassRef}
                  onChange={(e) => {
                    const resConfirmPassword = checkPassword.safeParse({
                      password: e.target.value,
                    });
                    resConfirmPassword.success
                      ? setErrorConfirmPass(null)
                      : setErrorConfirmPass(
                        resConfirmPassword.error.issues.map(
                          (err) => err.message,
                        )[0],
                      );
                  }}
                  className=" outline-none font-default-font-family  w-[100%]"
                />
                {eyePass ? (
                  <FaRegEye
                    onClick={handleEyePass}
                    style={{ cursor: "pointer" }}
                  />
                ) : (
                  <FaRegEyeSlash
                    onClick={handleEyePass}
                    style={{ cursor: "pointer" }}
                  />
                )}
              </div>
              {errroConfirmPass ? (
                <span className=" text-red ms-auto text-[0.65rem]">
                  {errroConfirmPass}
                </span>
              ) : (
                <span>{""}</span>
              )}
            </div>

            <div className="mt-5 flex gap-3">
              <Button
                onClick={() => {
                  setPage(2);
                }}
              >
                {" "}
                Previous
              </Button>
              <Button
                onClick={() => {
                  if (!passRef.current?.value) setErrorPass("Feild requied");
                  else if (!confirmPassRef.current?.value) setErrorConfirmPass("Feild requied");
                  else if (passRef.current?.value !== confirmPassRef.current?.value) setErrorConfirmPass("Password does not match");
                  else if (!errorPass && !errroConfirmPass) {
                    setPharmacistData({ ...pharmacistData, password: passRef.current?.value?.trim() });
                    setPage(4);
                  }
                }}
              >
                Next
              </Button>
            </div>
          </>
        )}
        {page === 4 && (
          <>
            <div className="flex flex-col gap-1 py-2 h-[5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Licence No./Registraion no. <sup>*</sup>
              </p>
              <input
                type="text"
                placeholder="1234567890123456"
                ref={regNoRef}
                onChange={(e) => {
                  const resRego = checkPharmacyRegNumber.safeParse({
                    pharmacyRegNumber: e.target.value,
                  });
                  resRego.success
                    ? setErrorRegNo(null)
                    : setErrorRegNo(
                      resRego.error.issues.map((err) => err.message)[0],
                    );
                }}
                className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
              />
              {erroRegNo !== "" ? (
                <span className=" text-red ms-auto text-[0.65rem]">
                  <span className=" flex justify-center items-center gap-[2px]">
                    {erroRegNo}
                  </span>
                </span>
              ) : (
                ""
              )}
            </div>

            <div className=" h-[6.5rem]">
              <p className=" font-default-font-family text-text-grey text-[0.8rem] ">
                Upload Certificates
              </p>

              <div className=" flex justify-between h-[5rem] gap-8">
                <label
                  htmlFor="files"
                  className="h-[40px] w-[40px] bg-[#D2D8EF] rounded-md flex justify-center items-center cursor-pointer"
                >
                  <MdOutlineAdd size={10} />
                </label>

                <input
                  type="file"
                  id="files"
                  className=" hidden my-5 rounded-md p-1 text-center text-[0.7rem]"
                  onChange={(e) => {
                    handlePrescriptionUpload(e);
                  }}
                />
                <div className=" flex flex-col h-[5rem]">
                  {file!.length > 0 &&
                    file?.map((item, index) => (
                      <div
                        key={index}
                        className=" my-1 bg-[#f5f5f5] j justify-between gap-10 items-center flex p-1 rounded-md "
                      >
                        <span
                          onClick={() => {
                            setModalImage(`${files![index]}`);
                            setOpenModal(true);
                          }}
                          className=" text-[#1444ef] text-[0.8rem]"
                        >
                          {item}
                        </span>
                        <button
                          type="button"
                          className=" bg-[#696969] h-[20px] w-[20px] p-1 flex  items-center rounded-[50%] "
                          onClick={() => {
                            handleItemDelete(index, item);
                          }}
                        >
                          <IoClose color="white" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
              {errorFile !== "" ? (
                <span className=" text-red flex justify-end text-[0.65rem]">
                  <span className=" flex justify-center items-center gap-[2px]">
                    {errorFile}
                  </span>
                </span>
              ) : (
                ""
              )}
            </div>

            <div className="mt-5 flex gap-3">
              <Button onClick={() => setPage(3)}> Previous</Button>
              <Button
                onClick={() => {
                  if (!regNoRef.current?.value) setErrorRegNo("Field required");
                  else if (errorFile || certificate!.length !== 2) setErrorFile("2 certificates requied");
                  else if (!erroRegNo && !errorFile) {
                    setPharmacistData({ ...pharmacistData, registration_no: regNoRef.current?.value?.trim() });
                    setPage(5);
                  }
                }}
              >
                Next
              </Button>
            </div>
          </>
        )}
        {page === 5 && (
          <>
            <div className="flex flex-col gap-1 py-2">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Address
              </p>

              <input
                onClick={() => {
                  setShowModal(true);
                }}
                readOnly
                value={` ${address.streetAndNumber} ${address.area}  ${address.city}  ${address.state} ${address.country} ${address.pincode}  `}
                placeholder="address"
                className=" bg-[#f5f5f5] outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md"
              />
            </div>

            <div className="mt-5 flex gap-3">
              <Button onClick={() => setPage(4)}> Previous</Button>
              <button
                onClick={handleRegistration}
                type="submit"
                className="w-[100%] bg-[#1444EF] border border-[#1444EF] text-white lg:p-3 p-[0.6rem] font-default-font-family hover:bg-transparent hover:text-[#1444EF] lg:rounded-lg rounded-md lg:text-normal text-[0.8rem] "
              >
                Submit
              </button>
            </div>
          </>
        )}
      </AuthenticationTemplate>
      {showModel && (
        <GenericModal onClose={() => setShowModal(false)} heading={`Address`}>
          <div className=" grid grid-cols-12 gap-3 md:gap-8 my-5 justify-center items-center">
            <div className=" col-span-12 md:col-span-6">
              <AddressForm
                setShowModal={setShowModal}
                address={address}
                setAddress={setAddress}
              />
            </div>
            {address.longitude && address.latitude ? (
              <div className=" md:col-span-6">
                <Map
                  longitude={address.longitude.toString()}
                  latitude={address.latitude.toString()}
                  updateCoordinates={updateCoordinates}
                />
              </div>
            ) : (
              <div className=" md:col-span-6 text-[1.5rem] text-[#969595] flex items-center justify-center w-[235px] sm:w-[350px] md:w-[350px] md:h-[350px]  h-[200px] bg-[#e1e1e1] ">
                Type address to see map!
              </div>
            )}
          </div>
        </GenericModal>
      )}
      <ImageModal open={openModal} setOpen={setOpenModal} image={modalImage} />
    </>
  );
}

export default RegisterPharma;

import { useState } from "react";
import AuthenticationTemplate from "../../../components/AuthenticationTemplate";
import { Link, useNavigate } from "react-router-dom";
import {
  fetchPharmacistDetails,
} from "../../../features/pharmacistDetailsSlice";
import { useAppDispatch } from "../../../app/store";
import { useForm, FormProvider } from "react-hook-form";
import GlobalSubmitButton from "../../../components/GlobalSubmitButton";
import GlobalPasswordInput from "../../../components/GlobalPasswordInput";
import GlobalInput from "../../../components/GlobalInput";
import { pharmaLogin } from "../../../interfaces/Forms/PharmacyForms";
import { yupResolver } from "@hookform/resolvers/yup";
import { UserApplicationClient } from "../../../config/axiosInstance";
import { notify } from "../../../utils/ToastNotify";
import { NotifyTypeEnum } from "../../../enum/notifyTypeEnum";
import { AxiosError } from "axios";
import ROUTES from "../../../utils/routes";

const PharmaLogin = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  const handleLogin = async (
    data: { email: string; pass: string },
    e: React.BaseSyntheticEvent<object, any, any> | undefined,
  ) => {
    try {
      e?.preventDefault();
      const rawData = await UserApplicationClient.post("/user/login-user", {
        email: data.email,
        password: data.pass,
        role: "pharmacist",
      });
      if (rawData.data.success) {
        rememberMe
          ? localStorage.setItem("token", rawData.data.data.token)
          : sessionStorage.setItem("token", rawData.data.data.token);
        localStorage.setItem("refreshToken", rawData.data.data.refreshToken);
        dispatch(fetchPharmacistDetails());
        notify('Login Successful!', NotifyTypeEnum.SUCCESS)
        navigate(ROUTES.PHARMACIST.BASE)
      } else notify(rawData.data.message);
    } catch (e: any) {
      if (e as AxiosError) notify('Invalid Details!');
      else notify('Invalid Details!');
    }
  };

  const method = useForm({
    resolver: yupResolver(pharmaLogin),
  });

  return (
    <>
      <AuthenticationTemplate subHeading="Welcome Back!">
        <FormProvider {...method}>
          <form
            onSubmit={method.handleSubmit((data, e) => {
              handleLogin(data, e);
            })}
          >
            <div className="flex flex-col ">
              <GlobalInput
                inputLabel="Email Id"
                name="email"
                required={true}
                placeholder="example@gmail.com"
              />

              <GlobalPasswordInput
                inputLabel="Password"
                name="pass"
                required={true}
                placeholder="example"
              />

              <div className="flex justify-between items-center ">
                <div className="flex gap-2">
                  <input
                    className="cursor-pointer"
                    checked={rememberMe}
                    type="checkbox"
                    id="remember"
                    onChange={() => {
                      setRememberMe((prev) => !prev);
                    }}
                  />
                  <label
                    htmlFor="remember"
                    className="text-sm text-[#1444EF] cursor-pointer"
                  >
                    Remember me
                  </label>
                </div>
                <Link
                  to={ROUTES.SEND_EMAIL}
                  className="text-sm  text-text-grey font-default-font-family cursor-pointer"
                >
                  Forgot Password?
                </Link>
              </div>
              <GlobalSubmitButton />

              <div className="text-sm text-center  text-gray-600 font-default-font-family mt-1">
                No account yet?{" "}
                <span className="text-[#1444EF]">
                  <Link to={ROUTES.PHARMACIST_REGISTER}>Sign Up</Link>
                </span>
              </div>
            </div>
          </form>
        </FormProvider>
      </AuthenticationTemplate>
    </>
  );
};

export default PharmaLogin;

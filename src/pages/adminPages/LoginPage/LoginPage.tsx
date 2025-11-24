import AuthenticationTemplate from "../../../components/AuthenticationTemplate";
import { notify } from "../../../utils/ToastNotify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import GlobalSubmitButton from "../../../components/GlobalSubmitButton";
import GlobalInput from "../../../components/GlobalInput";
import { adminLoginSchema } from "../../../interfaces/Forms/AdminForms";
import { UserApplicationClient } from "../../../config/axiosInstance";
import GlobalPasswordInput from "../../../components/GlobalPasswordInput";
import { fetchAdminDetails } from "../../../features/adminDetailsSlice";
import { useAppDispatch } from "../../../app/store";
import ROUTES from "../../../utils/routes";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const submitLogIn = async (data: { email: string, password: string }, e?: React.BaseSyntheticEvent) => {
    try {
      e!.preventDefault();
      const rawData = await UserApplicationClient.post("user/login-user", {
        email: data.email,
        password: data.password,
        role: "admin",
      });
      if (rawData.data.data) {
        localStorage.setItem("token", rawData.data.data.token);
        localStorage.setItem("refreshToken", rawData.data.data.refreshToken);
        dispatch(fetchAdminDetails());
        navigate(ROUTES.ADMIN.CUSTOMERS);
      }
      else notify(rawData.data.message);
    } catch (e: any) {
      console.log(e)
      e.response.status === 400 && notify('Authentication Failed')
    }
  };

  const method = useForm({
    resolver: yupResolver(adminLoginSchema),
  });

  return (
    <>
      <AuthenticationTemplate subHeading="Welcome Back!">
        <FormProvider {...method}>
          <form
            onSubmit={method.handleSubmit((data, e) => submitLogIn(data, e))}
          >
            <GlobalInput
              inputLabel="Email Id"
              placeholder="eg: John@gmail.com"
              type="email"
              name="email"
            />

            <GlobalPasswordInput
              inputLabel="Password"
              name="password"
              required={true}
              placeholder="eg: John@1234"
            />

            <GlobalSubmitButton />
          </form>
        </FormProvider>
      </AuthenticationTemplate>
    </>
  );
};

export default LoginPage;

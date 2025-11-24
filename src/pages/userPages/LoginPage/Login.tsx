import AuthenticationTemplate from "../../../components/AuthenticationTemplate";
import GlobalInput from "../../../components/GlobalInput";
import { useNavigate } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import GlobalSubmitButton from "../../../components/GlobalSubmitButton";
import { customerLoginSchema } from "../../../interfaces/Forms/CustomeForms";
import { yupResolver } from "@hookform/resolvers/yup";
import { notify } from "../../../utils/ToastNotify";
import ROUTES from "../../../utils/routes";
import { UserApplicationClient } from "../../../config/axiosInstance";

const Login = () => {
  const navigate = useNavigate();

  const method = useForm({
    resolver: yupResolver(customerLoginSchema),
  });

  const handleLogin = async (
    data: { email: string },
    e?: React.BaseSyntheticEvent
  ) => {
    e?.preventDefault();
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (emailRegex.test(data.email)) {
      const response = await UserApplicationClient.post("/user/send-otp", {
        email: data.email,
      });
      if (response.data.success) {
        localStorage.setItem('user_email', response.data.data);
        navigate(ROUTES.VERIFY_EMAIL);
      }
      else notify("Email can not be sent");
    } else {
      notify("Invalid Email");
    }
  };

  return (
    <>
      <AuthenticationTemplate subHeading="Welcome to medigen!">
        <FormProvider {...method}>
          <form
            onSubmit={method.handleSubmit((data, e) => handleLogin(data, e))}
            className=" flex flex-col gap-4"
          >
            <GlobalInput
              inputLabel="Email Id"
              required={true}
              name="email"
              placeholder="example@gmail.com"
            />
            <GlobalSubmitButton />
          </form>
        </FormProvider>
      </AuthenticationTemplate>
    </>
  );
};

export default Login;

import { FormEvent, useState } from "react";
import AuthenticationTemplate from "../../../components/AuthenticationTemplate";
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import { fetchUserByToken } from "../../../features/userSlice";
import { notify } from "../../../utils/ToastNotify";
import { useAppDispatch } from "../../../app/store";
import { NotifyTypeEnum } from "../../../enum/notifyTypeEnum";
import GlobalSubmitButton from "../../../components/GlobalSubmitButton";
import { UserApplicationClient } from "../../../config/axiosInstance";
import CountdownTimer from "../../../pages/pharmacistPages/LoginPage/CountDown";
import ROUTES from "../../../utils/routes";

const VerifyEmail = () => {
  const [otp, setOtp] = useState<string>("");
  const [resendActive, setResendActive] = useState(false);
  setTimeout(() => {
    setResendActive(true);
  }, 60000);
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const handleVerify = async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      const emailToken = localStorage.getItem("user_email");
      const rawData = await UserApplicationClient.post(`user/verify-otp`, {
        emailToken,
        otp,
      });
      if (rawData.data.success) {
        localStorage.setItem("token", rawData.data.data.token);
        localStorage.setItem("refreshToken", rawData.data.data.refreshToken);
        dispatch(fetchUserByToken());
        navigate(ROUTES.CUSTOMER.BASE);
        localStorage.removeItem("user_email");
      } else notify(rawData?.data.message);
    } catch (err: any) {
      notify(err.response.data.message);
    }
  };

  const handleResendOtp = () => {
    notify("OTP resend, check email", NotifyTypeEnum.SUCCESS);
  };

  return (
    <AuthenticationTemplate subHeading="Verify Email">
      <form onSubmit={(e: FormEvent<HTMLFormElement>) => handleVerify(e)}>
        <div className="flex flex-col gap-5 max-w-[100vw]">
          <p className=" font-default-font-family text-text-grey text-[0.8rem]">
            Enter 4 digit code sent to your email
          </p>
          <div className="flex items-center justify-center">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={4}
              renderSeparator={null}
              inputStyle={{
                marginRight: "30px",
                border: `1px solid #D9E1E8`,
                borderRadius: `5px`,
                height: "3rem",
                width: "3rem",
              }}
              renderInput={(props) => <input {...props} />}
            />
          </div>
          <div className="flex flex-col my-3 gap-2">
            <GlobalSubmitButton />
            {resendActive ? (
              <input onClick={handleResendOtp} placeholder="resend" />
            ) : (
              <div className="flex justify-end items-center gap-2">
                <span className="text-[14px] mt-0.5">
                  You can resend otp after
                </span>
                <CountdownTimer initialTime={60000} />
              </div>
            )}
          </div>
        </div>
      </form>
    </AuthenticationTemplate>
  );
};

export default VerifyEmail;

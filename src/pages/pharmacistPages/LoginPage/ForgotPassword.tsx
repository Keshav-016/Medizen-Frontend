import { useRef } from "react";
import AuthenticationTemplate from "../../../components/AuthenticationTemplate";
import Button from "../../../components/Button";
import { useNavigate } from "react-router-dom";
import { notify } from "../../../utils/ToastNotify";
import axios from "axios";
import PasswordInput from "../../../components/PasswordInput";
import { NotifyTypeEnum } from "../../../enum/notifyTypeEnum";
import { baseURL } from "../../../config/axiosInstance";
import ROUTES from "../../../utils/routes";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const pharmaEmail = new URLSearchParams(location.search).get("email");
  const password = useRef<HTMLInputElement>(null);
  const confirmPassword = useRef<HTMLInputElement>(null);
  const handlePasswordChange = async () => {
    try {
      if (password.current?.value.trim() === "")
        notify("Please Enter New Password");
      else if (confirmPassword.current?.value.trim() === "")
        notify("Please Confirm New Password");
      else if (!(password.current?.value === confirmPassword.current?.value))
        notify("New Password and Confirmed Password Does not match");
      else {
        await axios({
          method: "put",
          url: `${baseURL}user/pharmacist-forgot-password`,
          data: {
            password: password.current?.value,
          },
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${pharmaEmail}`,
          },
        });
        notify("Password Changed Successfully", NotifyTypeEnum.SUCCESS);
        navigate(ROUTES.PHARMACIST_LOGIN);
      }
    } catch (error: any) {
      notify(error.response.data.message);
    }
  };

  return (
    <>
      <AuthenticationTemplate subHeading="Reset Password">
        <>
          <PasswordInput
            inputLabel="New Password"
            placeholder={"*********"}
            ref={password}
            required={true}
          />
          <PasswordInput
            inputLabel="Confirm Password"
            placeholder={"*********"}
            ref={confirmPassword}
            required={true}
          />
          <Button onClick={handlePasswordChange}>Save Changes</Button>
        </>
      </AuthenticationTemplate>
    </>
  );
};

export default ForgotPassword;

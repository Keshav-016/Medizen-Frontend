import { useRef, useState } from "react";
import AuthenticationTemplate from "../../../components/AuthenticationTemplate";
import GenericInput from "../../../components/GenericInput";
import Button from "../../../components/Button";
import { useDispatch } from "react-redux";
import { sendPasswordLink } from "../../../features/pharmacistDetailsSlice";
import CountdownTimer from "./CountDown";
import { notify } from "../../../utils/ToastNotify";

const SendLink = () => {
  const [disableSendButton, setDisableSendButton] = useState<boolean>(false);
  const dispatch = useDispatch();
  const email = useRef<HTMLInputElement>(null);

  const handleSendOtp = () => {
    if (email.current?.value === "") {
      notify("Please Enter email");
      return;
    }
    dispatch(sendPasswordLink(email.current?.value));
    setDisableSendButton(true);
    setTimeout(() => {
      setDisableSendButton(false);
    }, 300000);
  };

  return (
    <>
      <AuthenticationTemplate subHeading="Forgot Password">
        <GenericInput
          inputLabel="Email Id"
          placeholder="abc@gmail.com"
          ref={email}
        />

        <div>
          <Button
            onClick={handleSendOtp}
            disabled={disableSendButton}
            className={`w-[100%] border ${disableSendButton ? "bg-[#7e91d4] border-[#7e91d4] cursor-not-allowed" : "bg-[#1444EF] border-[#1444EF] hover:text-[#1444EF] hover:bg-transparent"} text-white lg:p-3 p-[0.6rem] font-default-font-family lg:rounded-md rounded-sm lg:text-normal text-[0.8rem]`}
          >Send Link</Button>
          {disableSendButton && <CountdownTimer initialTime={300000} />}
        </div>
      </AuthenticationTemplate>
    </>
  );
};

export default SendLink;

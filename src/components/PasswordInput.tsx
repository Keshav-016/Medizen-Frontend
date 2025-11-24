import { forwardRef, useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

interface PasswordInputInterface
  extends React.InputHTMLAttributes<HTMLInputElement> {
  inputLabel: string;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputInterface>(
  ({ inputLabel, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleEye = () => {
      showPassword ? setShowPassword(false) : setShowPassword(true);
    };

    return (
      <div className="flex flex-col gap-1 ">
        <p className=" font-default-font-family text-text-grey text-[0.8rem]">
          {inputLabel}
          <span className="ms-1">*</span>
        </p>
        <div className=" flex border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.4rem] rounded-md">
          <input
            className=" w-full outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] text-[0.9rem] font-medium"
            type={showPassword ? 'text' : 'password'}
            ref={ref}
            {...props}
          />

          {showPassword ? <FaRegEye onClick={handleEye} style={{ cursor: "pointer" }} /> : <FaRegEyeSlash style={{ cursor: "pointer" }} onClick={handleEye} />}
        </div>
      </div>
    );
  },
);

export default PasswordInput;

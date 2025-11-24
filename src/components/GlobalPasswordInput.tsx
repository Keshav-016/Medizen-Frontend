import { FC, InputHTMLAttributes, useState } from "react";
import { useFormContext } from "react-hook-form";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

interface GlobalPasswordInterface
  extends InputHTMLAttributes<HTMLInputElement> {
  inputLabel?: string;
  required?: boolean;
}
const GlobalPasswordInput: FC<GlobalPasswordInterface> = ({
  inputLabel,
  ...props
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);

  const handleEye = () => {
    showPassword ? setShowPassword(false) : setShowPassword(true);
  };

  return (
    <div className="flex flex-col my-2 h-[100%] ">
      <p className=" font-default-font-family text-text-grey text-[0.8rem]">
        {inputLabel}
        <span className="ms-1">*</span>
      </p>
      <div className=" flex justify-between border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.7rem] rounded-md">
        <input
          {...register(props.name!)}
          className=" w-full outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] text-[0.9rem] font-medium "
          {...props}
          type={showPassword ? 'text' : 'password'}
        />

        {showPassword ? <FaRegEye onClick={handleEye} style={{ cursor: "pointer" }} /> : <FaRegEyeSlash style={{ cursor: "pointer" }} onClick={handleEye} />}
      </div>
      {props.name && errors[props.name] && (
        <p className=" text-red text-[12px] ms-auto">
          {errors[props.name]?.message as string}
        </p>
      )}
    </div>
  );
};

export default GlobalPasswordInput;

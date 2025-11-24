import { FC, InputHTMLAttributes } from "react";
import { useFormContext } from "react-hook-form";

interface GlobalInputInterface extends InputHTMLAttributes<HTMLInputElement> {
  inputLabel?: string;
  required?: boolean;
}

const GlobalInput: FC<GlobalInputInterface> = ({
  inputLabel,
  required,
  ...props
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="flex flex-col my-2 h-[5rem]">
      <p className=" font-default-font-family text-text-grey text-[0.8rem]">
        {inputLabel}
        {required ? <span className="ms-1">*</span> : ""}
      </p>
      <input
        {...register(props.name!)}
        {...props}
        className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] lg:p-[0.8rem] p-[0.7rem] text-[0.9rem] font-medium rounded-md"
      />
      {props.name && errors[props.name] && (
        <p className=" text-red text-[12px] ms-auto">
          {errors[props.name]?.message as string}
        </p>
      )}
    </div>
  );
};

export default GlobalInput;

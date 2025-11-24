import React from "react";
type ButtonType = "submit" | "reset" | "button" | undefined;

function ButtonOutlined({
  children,
  type,
  handleClick,
}: {
  children: React.ReactNode;
  type?: ButtonType;
  handleClick: () => void;
}) {
  return (
      <button
        type={type}
        onClick={handleClick}
        className="w-[100%] border border-[#1444EF] text-[#1444EF] lg:p-3 p-[0.6rem] font-default-font-family hover:bg-[#1444EF] hover:text-[#FFFF] lg:rounded-md rounded-sm lg:text-normal text-[0.8rem]"
      >
        {children}
      </button>
  );
}

export default ButtonOutlined;

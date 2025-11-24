import React from "react";
import { updatePharmacistPassword } from "../../../../features/pharmacistDetailsSlice";
import { notify } from "../../../../utils/ToastNotify";
import { useAppDispatch } from "../../../../app/store";
import GlobalPasswordInput from "../../../../components/GlobalPasswordInput";
import { FieldValues, FormProvider, useForm } from "react-hook-form";
import GlobalSubmitButton from "../../../../components/GlobalSubmitButton";

const PharmacistProfilePassword = () => {

  const method = useForm();
  const dispatch = useAppDispatch();
  const updatePassword = (data: FieldValues,
    e: React.BaseSyntheticEvent<object, any, any> | undefined) => {
    e && e.preventDefault();
    if (data.pass.trim() === "") {
      notify("Old Password is a required field");
      return;
    } else if (data.newPass.trim() === "") {
      notify("New Password is a required field");
      return;
    } else if (data.confirmNewPass.trim() === "") {
      notify("Confirm Password is a required field");
      return;
    } else if (data.newPass !== data.confirmNewPass) {
      notify("New password and Confirm Password does not match");
      return;
    } else {
      const passwordObject = {
        password: data.pass,
        newPassword: data.newPass,
        confirmPassword: data.confirmNewPass,
      };
      dispatch(updatePharmacistPassword(passwordObject));
      method.reset();
    }
  };



  return (
    <>
      <div className="w-[100%] bg-white rounded-md lg:p-5 p-4 h-[100%]">
        <h2 className="text-[1.2rem] font-medium">Password</h2>
        <FormProvider {...method}>
          <form className="mt-4 flex flex-col" onSubmit={method.handleSubmit((data, e) =>
            updatePassword(data, e),
          )
          }>
            <GlobalPasswordInput
              inputLabel={"Old Password"}
              placeholder={"John@1234"}
              required={true}
              name="pass"
            />
            <GlobalPasswordInput
              inputLabel={"New Password"}
              placeholder={"John@1234"}
              required={true}
              name="newPass"
            />
            <GlobalPasswordInput
              inputLabel={"Confirm Password"}
              placeholder={"John@1234"}
              required={true}
              name="confirmNewPass"
            />
            <div className="w-[30%] ms-auto mt-10">
              <GlobalSubmitButton />
            </div>
          </form>
        </FormProvider>
      </div>
    </>
  );
};

export default PharmacistProfilePassword;

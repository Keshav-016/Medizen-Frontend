import { notify } from "../../../../utils/ToastNotify";
import GlobalSubmitButton from "../../../../components/GlobalSubmitButton";
import GlobalPasswordInput from "../../../../components/GlobalPasswordInput";
import { FieldValues, FormProvider, useForm } from "react-hook-form";
import { UserApplicationClient } from "../../../../config/axiosInstance";
import { NotifyTypeEnum } from "../../../../enum/notifyTypeEnum";

const AdminProfilePassword = () => {
  const changeAdminPassword = async (
    data: FieldValues,
    e: React.BaseSyntheticEvent<object, any, any> | undefined,
  ) => {
    e?.preventDefault();
    if (data.newPass !== data.confirmNewPass) {
      notify("New password doesn't match");
      return;
    }
    if (data.oldPass === data.newPass) {
      notify("New password cannot be same as old password");
      return;
    }
    const rawData = await UserApplicationClient.put(
      "user/update-user-password",
      {
        password: data.oldPass,
        newPassword: data.newPass,
      },
    );
    rawData.data.data
      ? notify("Password updated successfully", NotifyTypeEnum.SUCCESS)
      : notify("Unable to update password!");
  };

  const method = useForm();

  return (
    <div className="w-[100%] bg-white rounded-md lg:p-5 p-4  h-[100%]">
      <h2 className="text-[1.5rem] font-default-font-family font-medium">
        Password
      </h2>
      <FormProvider {...method}>
        <form
          onSubmit={method.handleSubmit((data, e) =>
            changeAdminPassword(data, e),
          )}
          className="mt-4 flex flex-col gap-[3x]"
        >
          <GlobalPasswordInput
            inputLabel={"Old Password"}
            placeholder={"John@2377"}
            required={true}
            name="oldPass"
          />
          <GlobalPasswordInput
            inputLabel={"New Password"}
            placeholder={"Edwerd@1234"}
            required={true}
            name="newPass"
          />
          <GlobalPasswordInput
            inputLabel={"Confirm Password"}
            placeholder={"Edwerd@1234"}
            required={true}
            name="confirmNewPass"
          />
          <div className="w-[30%] ms-auto py-10">
            <GlobalSubmitButton />
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default AdminProfilePassword;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { notify } from "../utils/ToastNotify";
import { CustomerInterface } from "../interfaces/customerInterface";
import {
  UserApplicationClient,
  UserApplicationClientMedia,
} from "../config/axiosInstance";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";

export interface userStateInterface {
  data: CustomerInterface | undefined;
  isError: boolean;
  isLoading: boolean;
}
const initialState: userStateInterface = {
  isLoading: false,
  data: undefined,
  isError: false,
};

const handleLoading = (state: userStateInterface) => {
  state.isLoading = false;
};

const handleRejected = (state: userStateInterface) => {
  state.isLoading = false;
  state.isError = true;
};


export const fetchUserByToken = createAsyncThunk(
  "content/fetchUserByToken",
  async function () {
    const rawData = await UserApplicationClient.get("/user/get-customer");
    return rawData.data.data;
  }
);

export const updateUserDetails = createAsyncThunk(
  "content/updateUserDetails",
  async function (data: FormData) {
    const rawData = await UserApplicationClientMedia.put("/user/update", data);
    return rawData.data.data;
  }
);

const userSlice = createSlice({
  name: "user",
  reducers: {},
  initialState,

  extraReducers: (builder) => {


    builder.addCase(updateUserDetails.pending, handleLoading);
    builder.addCase(
      updateUserDetails.fulfilled,
      (state: userStateInterface, action) => {
        state.isLoading = false;
        state.data = action.payload;
        notify("Your data is update successfully!", NotifyTypeEnum.SUCCESS);
      }
    );
    builder.addCase(updateUserDetails.rejected, handleRejected);

    builder.addCase(fetchUserByToken.pending, handleLoading);
    builder.addCase(
      fetchUserByToken.fulfilled,
      (state: userStateInterface, action) => {
        state.isLoading = false;
        state.data = action.payload;
      }
    );
    builder.addCase(fetchUserByToken.rejected, handleRejected);

    // builder.addCase(updateUserProileImage.pending, handleLoading);
    // builder.addCase(
    //   updateUserProileImage.fulfilled,
    //   (state: userStateInterface, action) => {
    //     state.isLoading = false;
    //     if (state.data) state.data = { ...state.data, image: action.payload };
    //     notify(
    //       "Profile picture uploaded successfully!",
    //       NotifyTypeEnum.SUCCESS
    //     );
    //   }
    // );
    // builder.addCase(updateUserProileImage.rejected, handleRejected);
  },
});

export default userSlice.reducer;

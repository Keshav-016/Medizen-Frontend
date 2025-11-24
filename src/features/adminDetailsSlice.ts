import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { notify } from "../utils/ToastNotify";
import { AdminInterface } from "../interfaces/adminInterface";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";
import {
  UserApplicationClientMedia,
  UserApplicationClient,
} from "../config/axiosInstance";

export const fetchAdminDetails = createAsyncThunk(
  "admin/fetchAdminDetails",
  async function () {
    const rawData = await UserApplicationClient.get("/user/get-admin");
    return rawData.data.data;
  }
);

export const updateAdminData = createAsyncThunk(
  "admin/updateAdminData",
  async function (data: FormData) {
    const rawData = await UserApplicationClientMedia.put("/user/update", data);
    return rawData.data.data;
  }
);

export interface AdminStateInterface {
  data: AdminInterface | undefined;
  isError: boolean;
  isLoading: boolean;
}
const initialState: AdminStateInterface = {
  data: undefined,
  isError: false,
  isLoading: true,
};
const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(
      fetchAdminDetails.pending,
      (state: AdminStateInterface, _action) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      fetchAdminDetails.fulfilled,
      (state: AdminStateInterface, action) => {
        state.data = action.payload;
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      fetchAdminDetails.rejected,
      (state: AdminStateInterface, _action) => {
        state.isLoading = false;
        state.isError = true;
      }
    );

    builder.addCase(
      updateAdminData.pending,
      (state: AdminStateInterface, _action) => {
        (state.isLoading = true), (state.isError = false);
      }
    );
    builder.addCase(
      updateAdminData.fulfilled,
      (state: AdminStateInterface, action) => {
        state.data = action.payload;
        state.isLoading = false;
        state.isError = false;
        notify("Details updated successfully", NotifyTypeEnum.SUCCESS);
      }
    );
    builder.addCase(
      updateAdminData.rejected,
      (state: AdminStateInterface, _action) => {
        (state.isLoading = false), (state.isError = true);
      }
    );
  },
});

export default adminSlice.reducer;

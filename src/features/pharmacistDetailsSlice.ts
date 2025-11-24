import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { notify } from "../utils/ToastNotify";
import { pharmaSocket } from "../components/PharmacistNav";
import { PharmacistInterface } from "src/interfaces/pharmacistInterface";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";
import {
  UserApplicationClient,
  UserApplicationClientMedia,
} from "../config/axiosInstance";

interface UpdatePharmacistPasswordInterface {
  password: string | undefined;
  newPassword: string | undefined;
  confirmPassword: string | undefined;
}

export interface PharmacistDetailStateInterface {
  isLoading: boolean;
  data: PharmacistInterface | null;
  isError: boolean;
}


export const fetchPharmacistDetails = createAsyncThunk(
  "pharmacist/fetchPharmacistDetails",
  async function () {
    const rawData = await UserApplicationClient.get("/user/get-pharmacist");
    return rawData.data.data;
  }
);

export const updatePharmacistDetails = createAsyncThunk(
  "pharmacist/updatePharmacistDetails",
  async function (updatedData: FormData) {
    const rawData = await UserApplicationClientMedia.put(
      "/user/update",
      updatedData
    );
    return rawData.data.data;
  }
);

export const updatePharmacistPassword = createAsyncThunk(
  "pharmacist/updatePharmacistPassword",
  async function (passwordData: UpdatePharmacistPasswordInterface) {
    const rawData = await UserApplicationClient.post(
      "/user/pharmacist-forget-password",
      passwordData
    );
    if (rawData.data.success) notify("Password Changed Successfully", NotifyTypeEnum.SUCCESS);
    return rawData.data.data;
  }
);

export const sendPasswordLink: any = createAsyncThunk(
  "pharmacist/sendOtp",
  async function (email: string | undefined) {
    const rawData = await UserApplicationClient.post(
      "/user/pharmacist-forget-password-link",
      { email }
    );
    return rawData;
  }
);

const initialState: PharmacistDetailStateInterface = {
  isLoading: false,
  data: null,
  isError: false,
};

const pharmacistSlice = createSlice({
  name: "pharmacist",
  initialState,
  reducers: {
    logOut(state, action) {
      state.data = null;
      const token = localStorage.getItem("token");
      pharmaSocket.on("disconnected", () => {
        pharmaSocket.emit("DelPharmacist", token);
      });
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      action.payload.redirect();
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      fetchPharmacistDetails.pending,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      fetchPharmacistDetails.fulfilled,
      (state: PharmacistDetailStateInterface, action) => {
        state.data = action?.payload;
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      fetchPharmacistDetails.rejected,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = false;
        state.isError = true;
        state.data = null;
      }
    );

    builder.addCase(
      updatePharmacistDetails.pending,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      updatePharmacistDetails.fulfilled,
      (state: PharmacistDetailStateInterface, action) => {
        state.data = {
          ...state.data,
          ...action.payload,
          pharmacy: {
            address: { address: { ...state.data?.pharmacy.address.address } },
          },
        };
        state.isLoading = false;
        state.isError = false;
        notify("Profile Updated successfully", NotifyTypeEnum.SUCCESS);
      }
    );
    builder.addCase(
      updatePharmacistDetails.rejected,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = false;
        state.isError = true;
        notify("Profile Updation failed");
      }
    );

    builder.addCase(
      updatePharmacistPassword.pending,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      updatePharmacistPassword.fulfilled,
      (state: PharmacistDetailStateInterface, action) => {
        state.data = action.payload;
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      updatePharmacistPassword.rejected,
      (state: PharmacistDetailStateInterface, action) => {
        state.isLoading = false;
        state.isError = true;
        notify(action.error.message!);
      }
    );
    builder.addCase(
      sendPasswordLink.pending,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      sendPasswordLink.fulfilled,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = false;
        state.isError = false;
        notify("mail Sent Successfully", NotifyTypeEnum.SUCCESS);
      }
    );
    builder.addCase(
      sendPasswordLink.rejected,
      (state: PharmacistDetailStateInterface) => {
        state.isLoading = false;
        state.isError = true;
        notify("Failed to send otp");
      }
    );
  },
});

export const { logOut } = pharmacistSlice.actions;
export default pharmacistSlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UserAddressState } from "src/components/UserAddress";
import { UserApplicationClient } from "../config/axiosInstance";
import { notify } from "../utils/ToastNotify";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";
import { FullAddressInterface } from "../interfaces/addressInterface";

export const fetchAllUserAddress = createAsyncThunk(
  "userAddress/fetchAllUserAddress",
  async function () {
    const rawData = await UserApplicationClient.get(
      "/user-address/get-address"
    );
    return rawData.data.data;
  }
);

export const addNewAddress = createAsyncThunk(
  "userAddress/addNewAddress",
  async function (data: FullAddressInterface) {
    const rawData = await UserApplicationClient.post(
      "/user-address/add-update-address",
      { ...data }
    );
    return rawData.data.data;
  }
);

export const editAddress = createAsyncThunk(
  "userAddress/editAddress",
  async function (data: { data: FullAddressInterface; id: string }) {
    const rawData = await UserApplicationClient.post(
      `/user-address/add-update-address?id=${data.id}`,
      { ...data.data }
    );
    return rawData.data.data;
  }
);

export const deleteAddress = createAsyncThunk(
  "userAddress/deleteAddress",
  async function (id: string) {
    const rawData = await UserApplicationClient.delete(
      `/user-address/delete-address?id=${id}`
    );
    return rawData.data.data;
  }
);

const initialState: UserAddressState = {
  isLoading: false,
  data: [],
  deliveryAddress: {},
  isError: false,
};

const handleLoading = (state: UserAddressState) => {
  state.isLoading = false;
};

const handleRejected = (state: UserAddressState) => {
  state.isLoading = false;
  state.isError = true;
};

const userAddressSlice = createSlice({
  name: "userAddress",
  initialState,
  reducers: {
    deliveryAddress(state, action) {
      state.deliveryAddress = state.data.find(
        (ele) => ele._id === action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllUserAddress.pending, handleLoading);
    builder.addCase(fetchAllUserAddress.fulfilled, (state, action) => {
      if (action.payload !== null) {
        state.deliveryAddress = action?.payload[0];
        state.data = action.payload;
      } else {
        state.deliveryAddress = {};
      }
    });
    builder.addCase(fetchAllUserAddress.rejected, handleRejected);

    builder.addCase(addNewAddress.pending, handleLoading);
    builder.addCase(addNewAddress.fulfilled, (state, action) => {
      state.data.push(action.payload);
      notify("Address added successfully!", NotifyTypeEnum.SUCCESS);
    });
    builder.addCase(addNewAddress.rejected, handleRejected);

    builder.addCase(editAddress.pending, handleLoading);
    builder.addCase(editAddress.fulfilled, (state, action) => {
      const editIndex = state.data.findIndex(
        (ele) => ele._id === action.payload._id
      );
      state.data[editIndex] = action.payload;
      notify("Address edited successfully!", NotifyTypeEnum.SUCCESS);
    });
    builder.addCase(editAddress.rejected, handleRejected);

    builder.addCase(deleteAddress.pending, handleLoading);
    builder.addCase(deleteAddress.fulfilled, (state, action) => {
      const editIndex = state.data.findIndex(
        (ele) => ele._id === action.payload._id
      );
      state.data.splice(editIndex, 1);
    });
    builder.addCase(deleteAddress.rejected, handleRejected);
  },
});

export const { deliveryAddress } = userAddressSlice.actions;
export default userAddressSlice.reducer;

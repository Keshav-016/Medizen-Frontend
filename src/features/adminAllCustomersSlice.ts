import { notify } from "../utils/ToastNotify";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CustomerInterface } from "../interfaces/customerInterface";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";
import { UserApplicationClient } from "../config/axiosInstance";

export const fetchAllCustomerList: any = createAsyncThunk(
  "adminAllCustomer/fetchAllCustomerList",
  async function ({
    searchedName,
    page,
  }: {
    searchedName: string;
    page: number;
  }) {
    const rawData = await UserApplicationClient.get(
      `/user/get-all-customers?page=${page}&searchedName=${searchedName}`
    );
    return rawData.data;
  }
);

export const deleteFromCustomerList: any = createAsyncThunk(
  "adminAllCustomer/deleteFromCustomerList",
  async function (id) {
    const rawData = await UserApplicationClient.delete(
      `/user/delete-customer?id=${id}`
    );
    return rawData.data.data;
  }
);

export const blockUser = createAsyncThunk(
  "adminAllCustomer/blockUser",
  async function ({ userId, checked }: { userId: string; checked: boolean }) {
    try {
      const rawData = await UserApplicationClient.put(
        `user/update?id=${userId}`,
        { isBlocked: !checked }
      );
      !checked
        ? notify("User has been successfully blocked")
        : notify(
            "User has been successfully unblocked",
            NotifyTypeEnum.SUCCESS
          );
      return rawData.data.data;
    } catch (error) {
      console.log(error);
    }
  }
);

export interface adminAllCustomerStateType {
  data: CustomerInterface[] | undefined;
  total: number | null;
  isLoading: boolean;
  isError: boolean;
}
const initialState: adminAllCustomerStateType = {
  data: undefined,
  total: null,
  isLoading: false,
  isError: false,
};

const adminAllCustomerDetails = createSlice({
  name: "adminAllCustomer",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(
      fetchAllCustomerList.pending,
      (state: adminAllCustomerStateType, _action) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      fetchAllCustomerList.fulfilled,
      (state: adminAllCustomerStateType, action) => {
        state.total = action.payload.total;
        state.data = action.payload.data;
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      fetchAllCustomerList.rejected,
      (state: adminAllCustomerStateType, _action) => {
        state.isLoading = false;
        state.isError = true;
      }
    );

    builder.addCase(deleteFromCustomerList.pending, () => {});
    builder.addCase(
      deleteFromCustomerList.fulfilled,
      (state: adminAllCustomerStateType, action) => {
        state.data = state.data?.filter(
          (item: CustomerInterface) => item._id !== action.payload._id
        );
        state.total = action.payload.data.total;
      }
    );
    builder.addCase(deleteFromCustomerList.rejected, () => {});

    builder.addCase(blockUser.pending, () => {});

    builder.addCase(
      blockUser.fulfilled,
      (state: adminAllCustomerStateType, action) => {
        const isBlocked = action?.payload?.isBlocked;
        state?.data?.forEach((item: CustomerInterface, ind: number) => {
          if (state.data && item?._id === action?.payload?._id) {
            state.data[ind].isBlocked = isBlocked;
          }
        });
      }
    );
    builder.addCase(blockUser.rejected, () => {});
  },
});

export default adminAllCustomerDetails.reducer;

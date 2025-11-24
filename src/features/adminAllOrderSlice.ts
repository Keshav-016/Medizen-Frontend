import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { notify } from "../utils/ToastNotify";
import { UserOrderInterface } from "src/interfaces/userOrderInterface";
import { UserApplicationClient } from "../config/axiosInstance";

export const getAllOrdersDetails = createAsyncThunk(
  "adminAllOrder/getAllOrdersDetails",
  async function (page: number) {
    try {
      const rawData = await UserApplicationClient.get(`order/get-all?page=${page}`);
      return rawData.data.data;
    } catch (error: any) {
      notify(error.response.data.message);
      return Promise.reject(error);
    }
  },
);

export interface AllOrderStateInterface {
  data: UserOrderInterface[] | undefined;
  total: number | null;
  isError: boolean;
  isLoading: boolean;
}
const initialState: AllOrderStateInterface = {
  data: [],
  total: null,
  isError: false,
  isLoading: false,
}

const allOrdersSlice = createSlice({
  name: "adminAllOrder",
  reducers: {},
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getAllOrdersDetails.pending, (state: AllOrderStateInterface, _action) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(getAllOrdersDetails.fulfilled, (state: AllOrderStateInterface, action) => {
      state.data = action.payload.ordersData;
      state.total = action.payload.total;
      state.isLoading = false;
      state.isError = false;
    });
    builder.addCase(getAllOrdersDetails.rejected, (state: AllOrderStateInterface, _action) => {
      state.isError = true;
      state.isLoading = false;
    });
  },
});

export default allOrdersSlice.reducer;

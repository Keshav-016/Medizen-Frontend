import { createAsyncThunk, createSlice, current } from "@reduxjs/toolkit";
import { FinalOrderDetailInterface } from "../interfaces/finalOrderInterface";
import { UserApplicationClient } from "../config/axiosInstance";
import { PharmacistOrderTabs } from "../enum/orderStatus";

export const fetchFinalOrders = createAsyncThunk(
  "orders/fetchFinalOrders",
  async function ({
    startDate,
    endDate,
    status,
  }: {
    startDate: string | Date;
    endDate: string | Date;
    status: string | any;
  }) {
    const start = startDate === 'all' ? 'all' : new Date(startDate).toISOString().slice(0, 10);
    const end = endDate === 'all' ? 'all' : new Date(endDate).toISOString().slice(0, 10);
    const rawData = await UserApplicationClient.get(
      `/order/get-orders-pharmacist?startDate=${start}&endDate=${end}&status=${status}`
    );
    return rawData.data.data;
  }
);

export interface orderStateInterface {
  data: FinalOrderDetailInterface[] | null;
  filterOrderBy: {
    dateRange: {
      startDate: Date | null | string;
      endDate: Date | null | string;
    };
    orderViewFilter: PharmacistOrderTabs;
  };
  isLoading: boolean;
  error: boolean;
}

const initialState: orderStateInterface = {
  data: null,
  filterOrderBy: {
    dateRange: {
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
    },
    orderViewFilter: PharmacistOrderTabs.ALL,
  },
  isLoading: false,
  error: false,
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    upateOrderFilter(state, action) {
      const previousData = current(state.filterOrderBy);
      const updatedData = action.payload;
      state.filterOrderBy = { ...previousData, ...updatedData };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      fetchFinalOrders.pending,
      (state: orderStateInterface, _action) => {
        state.isLoading = true;
        state.error = false;
      }
    );
    builder.addCase(
      fetchFinalOrders.fulfilled,
      (state: orderStateInterface, action) => {
        state.isLoading = false;
        state.error = false;
        state.data = action.payload;
      }
    );
    builder.addCase(
      fetchFinalOrders.rejected,
      (state: orderStateInterface, _action) => {
        state.isLoading = false;
        state.error = true;
      }
    );
  },
});

export default orderSlice.reducer;
export const { upateOrderFilter } = orderSlice.actions;

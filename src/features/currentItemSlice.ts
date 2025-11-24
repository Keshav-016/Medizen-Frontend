import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UserApplicationClient } from "../config/axiosInstance";

export const getMedicineItem = createAsyncThunk(
  "currentItem/getMedicineItem",
  async function (id: string) {
    const rawData = await UserApplicationClient.get(
      `/medicines/get-medicine?medicineId=${id}`
    );
    return rawData.data.data;
  }
);

const currentItemSlice = createSlice({
  name: "product",
  initialState: {},
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getMedicineItem.pending, () => {});
    builder.addCase(getMedicineItem.fulfilled, (_state, action) => {
      return action.payload;
    });
    builder.addCase(getMedicineItem.rejected, () => {});
  },
});

export default currentItemSlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { MedicineInterface } from "src/interfaces/medicineInterface";
import { UserApplicationClient } from "../config/axiosInstance";

export interface ProductStateInterface {
  data: MedicineInterface[] | undefined;
  total: null | number;
  isLoading: boolean;
  searchedProducts: MedicineInterface[] | undefined;
  isError: boolean;
}
const initialState: ProductStateInterface = {
  data: undefined,
  total: null,
  isLoading: false,
  searchedProducts: undefined,
  isError: false,
};

const handleLoading = (state: ProductStateInterface) => {
  state.isLoading = false;
};

const handleRejected = (state: ProductStateInterface) => {
  state.isLoading = false;
  state.isError = true;
};

export const fetchProductLists: any = createAsyncThunk(
  "product/fetchProductLists",
  async function ({
    page,
    searchedMedicine,
  }: {
    page: number;
    searchedMedicine: string;
  }) {
    const rawData = await UserApplicationClient.get(
      `/medicines/get-all?page=${page}&searchedMedicine=${searchedMedicine}`
    );
    return rawData.data.data;
  }
);

export const deleteProducts: any = createAsyncThunk(
  "product/deleteProducts",
  async function (id) {
    const rawData = await UserApplicationClient.delete(
      `/medicines/delete-medicine?id=${id}`
    );
    return rawData.data.data;
  }
);

export const updateProducts: any = createAsyncThunk(
  "product/updateProducts",
  async function (medsObj: any) {
    const rawData = await UserApplicationClient.put(
      `/medicines/update-medicine?id=${medsObj.id}`,
      { ...medsObj }
    );
    return rawData.data.data;
  }
);

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProductLists.pending, handleLoading);
    builder.addCase(
      fetchProductLists.fulfilled,
      (state: ProductStateInterface, action) => {
        state.data = action?.payload?.medicineData;
        state.total = action?.payload?.total;
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(fetchProductLists.rejected, handleRejected);

    builder.addCase(deleteProducts.pending, handleLoading);
    builder.addCase(
      deleteProducts.fulfilled,
      (state: ProductStateInterface, action) => {
        state.data = state.data?.filter(
          (item) => item._id !== action.payload._id
        );
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(deleteProducts.rejected, handleRejected);

    builder.addCase(updateProducts.pending, handleLoading);
    builder.addCase(
      updateProducts.fulfilled,
      (state: ProductStateInterface, action) => {
        const foundProduct = state.data?.findIndex(
          (ele) => ele._id === action.payload._id
        );
        state.data![foundProduct!] = action.payload;
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(updateProducts.rejected, handleRejected);
  },
});

export default productSlice.reducer;

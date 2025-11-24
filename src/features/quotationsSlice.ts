import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { QuotationInterface } from "../interfaces/quotationInterface";
import { MedicineOrderInterface } from "../interfaces/medicineOrderInterface";
import { UserApplicationClient } from "../config/axiosInstance";

export interface MakeOfferDataType {
  orderId: string | undefined;
  medicines: MedicineOrderInterface[] | null;
  discount: number;
  notes: string;
  deliveryDate: Date;
  deliverySlot: number;
  price: number;
}

export const fetchQuotations = createAsyncThunk(
  "quotations/getQuotations",
  async () => {
    const rawData = await UserApplicationClient.get(
      "/order/pharmacist-get-all"
    );
    return rawData.data.data;
  }
);

export const makeOffer = createAsyncThunk(
  "quotations/makeOffer",
  async (data: MakeOfferDataType) => {
    await UserApplicationClient.post("/quotation/offer", data);
    return data;
  }
);

export interface QuotationStateInterface {
  data: QuotationInterface[] | undefined;
  isLoading: boolean;
  isError: boolean;
}
const initialState: QuotationStateInterface = {
  data: undefined,
  isLoading: false,
  isError: false,
};

const quotationSlice = createSlice({
  name: "quotations",
  initialState,
  reducers: {
    addMedicine(state: QuotationStateInterface, action) {
      state.data?.forEach((item, index) => {
        if (state.data && item._id === action.payload.id) {
          state.data[index].medicines.push({
            medicineId: action.payload.medicineId,
            quantity: action.payload.quantity,
            isAvailable: action.payload.isAvailable,
          });
        }
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchQuotations.pending, (state, _action) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(fetchQuotations.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.data = action.payload;
    });
    builder.addCase(fetchQuotations.rejected, (state, _action) => {
      state.isLoading = false;
      state.isError = true;
    });
    builder.addCase(makeOffer.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.data = state?.data?.filter(
        (item) => item._id !== action.payload.orderId
      );
    });
    builder.addCase(makeOffer.pending, (state, _action) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(makeOffer.rejected, (state, _action) => {
      state.isLoading = false;
      state.isError = true;
    });
  },
});

export const { addMedicine } = quotationSlice.actions;

export default quotationSlice.reducer;

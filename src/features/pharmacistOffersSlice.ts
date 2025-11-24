import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UserApplicationClient } from "../config/axiosInstance";
import { QuotationInterface } from "src/interfaces/quotationInterface";

export const getAllPharmacistOffer : any= createAsyncThunk(
  "offers/getAllPharmacistOffer",
  async function (id) {
    const rawData = await UserApplicationClient.get(`/quotation/get-offers?orderId=${id}`)
    return rawData.data.data;
  },
);

export interface PharmacistOfferStateInterface {
  data: QuotationInterface[] | undefined;
  isError: boolean;
  isLoading: boolean;
}
const initialState: PharmacistOfferStateInterface = {
  data: undefined,
  isError: false,
  isLoading: false,
};

const pharmacistOffers = createSlice({
  name: "pharmacistOffers",
  reducers: {},
  initialState,
  extraReducers: (builder) => {
    builder.addCase(
      getAllPharmacistOffer.pending,
      (state: PharmacistOfferStateInterface, _action) => {
        state.isError = false;
        state.isLoading = true;
      },
    );
    builder.addCase(
      getAllPharmacistOffer.fulfilled,
      (state: PharmacistOfferStateInterface, action) => {
        state.data = action.payload;
        state.isError = false;
        state.isLoading = false;
      },
    );
    builder.addCase(
      getAllPharmacistOffer.rejected,
      (state: PharmacistOfferStateInterface, _action) => {
        state.isError = true;
        state.isLoading = false;
      },
    );
  },
});

export default pharmacistOffers.reducer;

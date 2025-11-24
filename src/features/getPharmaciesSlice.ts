import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { notify } from "../utils/ToastNotify";
import { UserApplicationClient } from "../config/axiosInstance";
import { PharmacistInterface } from "src/interfaces/pharmacistInterface";
import { NotifyTypeEnum } from "../enum/notifyTypeEnum";

export const getPharmaciesDetails: any = createAsyncThunk(
  "pharmacies/getPharmaciesDetails",
  async function ({
    page,
    searchedPharmacy,
  }: {
    page: number;
    searchedPharmacy: string;
  }) {
    const rawData = await UserApplicationClient.get(
      `/pharma-data/getAll?page=${page}&searchedPharmacy=${searchedPharmacy}`
    );
    return rawData.data.data;
  }
);

export const pharmaciesApproval: any = createAsyncThunk(
  "pharmacies/pharmaciesApproval",
  async function (id) {
    const rawData = await UserApplicationClient.put(
      `/pharma-data/approve?id=${id}`
    );
    return rawData.data.data;
  }
);

export const pharmaciesReject: any = createAsyncThunk(
  "pharmacies/pharmaciesReject",
  async function (id) {
    await UserApplicationClient.put(`/pharma-data/reject?id=${id}`);
    return id;
  }
);

export const pharmaciesBlock: any = createAsyncThunk(
  "pharmacies/pharmaciesBlock",
  async function ({ id, checked }: { id: string; checked: boolean }) {
    const rawData = await UserApplicationClient.put(`/user/update?id=${id}`, {
      isBlocked: checked,
    });
    checked
      ? notify("Pharmacist has been successfully blocked")
      : notify(
          "Pharmacist has been successfully unblocked",
          NotifyTypeEnum.SUCCESS
        );
    return rawData.data.data;
  }
);

export interface PharmacyStateInterface {
  data: PharmacistInterface[] | undefined;
  isLoading: boolean;
  total?: number;
  isError: boolean;
}

const initialState: PharmacyStateInterface = {
  data: undefined,
  isLoading: false,
  isError: false,
};

const pharmaciesSlice = createSlice({
  name: "pharmacies",
  reducers: {},
  initialState,
  extraReducers: (builder) => {
    builder.addCase(
      getPharmaciesDetails.pending,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(getPharmaciesDetails.fulfilled, (state, action) => {
      state.data = action?.payload?.data;
      state.total = action?.payload?.total;
      state.isLoading = false;
      state.isError = false;
    });
    builder.addCase(
      getPharmaciesDetails.rejected,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = false;
        state.isError = true;
      }
    );

    builder.addCase(
      pharmaciesApproval.pending,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      pharmaciesApproval.fulfilled,
      (state: PharmacyStateInterface, action) => {
        const isApproved = action.payload.isApproved;
        state?.data?.forEach((item, ind) => {
          if (state.data && item?.pharmacy._id === action.payload._id) {
            state.data[ind].pharmacy.isApproved = isApproved;
          }
        });
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      pharmaciesApproval.rejected,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = false;
        state.isError = true;
      }
    );

    builder.addCase(
      pharmaciesReject.pending,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = true;
        state.isError = false;
      }
    );
    builder.addCase(
      pharmaciesReject.fulfilled,
      (state: PharmacyStateInterface, action) => {
        state.data = state?.data?.filter(
          (item) => item?._id !== action?.payload
        );
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      pharmaciesReject.rejected,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = false;
        state.isError = true;
      }
    );

    builder.addCase(
      pharmaciesBlock.pending,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      pharmaciesBlock.fulfilled,
      (state: PharmacyStateInterface, action) => {
        const isBlocked = action.payload.isBlocked;
        state?.data?.forEach((item, ind) => {
          if (state.data && item?._id === action.payload._id) {
            state.data[ind].isBlocked = isBlocked;
          }
        });
        state.isLoading = false;
        state.isError = false;
      }
    );
    builder.addCase(
      pharmaciesBlock.rejected,
      (state: PharmacyStateInterface, _action) => {
        state.isLoading = false;
        state.isError = true;
      }
    );
  },
});

export default pharmaciesSlice.reducer;

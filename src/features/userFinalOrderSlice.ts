import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Swal from "sweetalert2";
import { UserOrderInterface } from "../interfaces/userOrderInterface";
import {
  UserApplicationClient,
  UserApplicationClientMedia,
} from "../config/axiosInstance";
import { userSocket } from "../components/NavbarDefault";

export const getAllUserOrders = createAsyncThunk(
  "orders/getUserOrders",
  async function ({
    dateFilter,
    orderStatus,
  }: {
    dateFilter: number;
    orderStatus: string;
  }) {
    const rawData = await UserApplicationClient.get(
      `/order/user-get-all?year=${dateFilter}&status=${orderStatus}`
    );
    return rawData.data.data;
  }
);

export const showCurrentOrder = createAsyncThunk(
  "orders/showCurrentOrder",
  async function (id: string) {
    const rawData = await UserApplicationClient.get(
      `/order/get-order?orderId=${id}`
    );
    return rawData.data.data;
  }
);

const showOrderConfirmed = (
  continueShopping: () => void,
  viewOrder: () => void
) => {
  Swal.fire({
    html: `<span class="font-default-font-family text-[#737A83] text-[1rem]">${"Your order has been successfully placed"}</span>`,
    icon: `success`,
    showCancelButton: true,
    confirmButtonColor: "#1444ef",
    cancelButtonColor: "#929292",
    cancelButtonText: "Continue Shopping",
    confirmButtonText: `${"View Order"}`,
  })
    .then(function (confirm) {
      if (confirm.isConfirmed) {
        viewOrder();
      } else {
        continueShopping();
      }
    })
    .catch(function (reason) {
      alert("The alert was dismissed by the user: " + reason);
    });
};

export const addNewOrder = createAsyncThunk(
  "orders/addNewOrder",
  async function ({
    formData,
    updateCartItem,
    continueShopping,
    viewOrder,
  }: {
    formData: FormData;
    continueShopping: () => void;
    viewOrder: () => void;
    updateCartItem: () => void;
  }) {
    const rawData = await UserApplicationClientMedia.post(
      "/order/make-order",
      formData
    );
    userSocket.emit("placeOrder");
    updateCartItem();
    showOrderConfirmed(continueShopping, viewOrder);
    return rawData.data.data;
  }
);

export interface userOrderStateInterface {
  data: UserOrderInterface[] | undefined;
  viewingOrder: UserOrderInterface | null;
  totalPendingOrders: number;
  isLoading: boolean;
  isError: boolean;
}
const initialState: userOrderStateInterface = {
  data: [],
  viewingOrder: null,
  totalPendingOrders: 0,
  isLoading: false,
  isError: false,
};

const userOrders = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAllUserOrders.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(
      getAllUserOrders.fulfilled,
      (state: userOrderStateInterface, action) => {
        state.isLoading = false;
        state.isError = false;
        state.data = action.payload;
        let countPendingOrders = 0;
        action.payload?.forEach((ele: UserOrderInterface) => {
          if (ele.status === "pending") {
            countPendingOrders++;
          }
        });
        state.totalPendingOrders = countPendingOrders;
      }
    );
    builder.addCase(getAllUserOrders.rejected, (state) => {
      state.isLoading = false;
      state.isError = true;
    });

    builder.addCase(addNewOrder.pending, () => {});
    builder.addCase(addNewOrder.fulfilled, (state, action) => {
      state.data && state.data.push(action.payload);
    });
    builder.addCase(addNewOrder.rejected, () => {});

    builder.addCase(showCurrentOrder.pending, () => {});
    builder.addCase(showCurrentOrder.fulfilled, (state, action) => {
      state.viewingOrder = action.payload;
    });
    builder.addCase(showCurrentOrder.rejected, () => {});
  },
});

export default userOrders.reducer;

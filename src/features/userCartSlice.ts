import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { notify } from "../utils/ToastNotify";
import { UserCartInterface } from "../interfaces/AddToCartInterface";
import updateCartHelper, {
  updateLocalStorage,
} from "../utils/updateCartHelper";
import { UserApplicationClient } from "../config/axiosInstance";

export interface userCartStateInterface {
  isLoading: boolean;
  userCart: UserCartInterface[];
  isError: boolean;
}

const initialState: userCartStateInterface = {
  isLoading: false,
  userCart: [],
  isError: false,
};

export const getCartItems = createAsyncThunk(
  "usercart/getCartItems",
  async function () {
    const rawData = await UserApplicationClient.get("/cart/get-cart-data");
    return rawData.data.data.cartItems;
  }
);

const userCartSlice = createSlice({
  name: "userCart",
  initialState,
  reducers: {
    updateInitailState(state) {
      let cartArr = JSON.parse(localStorage.getItem("cartArray")!) || [];
      state.userCart = cartArr;
    },

    addToCart(state, action) {
      const foundProduct = state.userCart.find(
        (ele) =>
          ele?.medicineId?._id ===
          action.payload.itemProduct._id
      );
      let qty = foundProduct?.quantity;
      const { previewBottom, previewImage, previewMiddle, previewTop, ...newObject } = action.payload.itemProduct;
      if (foundProduct) {
        if (foundProduct.quantity! >= 10) {
          notify("You cannot add more then 10 medicines per order");
          return;
        }
        foundProduct.quantity!++;
        qty && qty++;
      } else {
        qty = 1;

        state.userCart.push({
          medicineId: newObject,
          quantity: 1,
        });
      }
      !action.payload.user.data
        ? updateLocalStorage(newObject, "add")
        : updateCartHelper(newObject._id, qty!);
    },

    decreaseQuantity(state, action) {
      const { previewBottom, previewImage, previewMiddle, previewTop, ...newObject } = action.payload.itemProduct;
      const foundProductIndex = state.userCart.findIndex(
        (ele) =>
          ele?.medicineId?._id ===
          newObject._id
      );
      let qty =
        foundProductIndex >= 0 ? state.userCart[foundProductIndex].quantity : 0;
      if (
        foundProductIndex >= 0 &&
        state.userCart[foundProductIndex].quantity
      ) {
        if (state.userCart[foundProductIndex]?.quantity > 1) {
          state.userCart[foundProductIndex].quantity--;
          qty && qty--;
        } else {
          state.userCart.splice(foundProductIndex, 1);
          qty = 0;
        }
        !action.payload.user.data
          ? updateLocalStorage(newObject, "minus")
          : updateCartHelper(newObject._id, qty!);
      }
    },

    deleteSingelCartItem(state, action) {
      const id = action.payload.user.data
        ? action.payload.item._id
        : action.payload.item?._id;

      const item = action.payload.user.data
        ? action.payload.item
        : action.payload.item;

      const foundProductIndex = state.userCart.findIndex(
        (ele: UserCartInterface) =>
          ele?.medicineId?._id === id
      );
      const qty = 0;
      state.userCart.splice(foundProductIndex, 1);
      action.payload.user.data
        ? updateCartHelper(id, qty)
        : updateLocalStorage(item, "del");
    },

    updateItemQty(state, action) {
      const foundProductIndex = !action.payload.user.data
        ? state.userCart.findIndex(
          (ele: UserCartInterface) =>
            ele?.medicineId?._id ===
            action.payload.productObj?.medicineId?._id
        )
        : state.userCart.findIndex(
          (ele: UserCartInterface) =>
            ele?.medicineId?._id ===
            action.payload.productObj?.medicineId._id
        );
      let qty = action.payload.productObj.quantity;
      if (foundProductIndex >= 0) state.userCart[foundProductIndex].quantity = qty;
      !action.payload.user.data
        ? updateLocalStorage(
          action.payload.productObj?.medicineId,
          "update",
          action.payload.productObj.quantity
        )
        : updateCartHelper(action.payload.productObj?.medicineId?._id, qty);
    },
  },

  extraReducers: (builder) => {
    builder.addCase(getCartItems.pending, () => { });
    builder.addCase(getCartItems.fulfilled, (state, action) => {
      if (!action.payload) {
        state.userCart = [];
      } else {
        state.userCart = action.payload;
      }
    });
    builder.addCase(getCartItems.rejected, () => { });
  },
});

export const {
  updateInitailState,
  addToCart,
  decreaseQuantity,
  deleteSingelCartItem,
  updateItemQty,
} = userCartSlice.actions;

export default userCartSlice.reducer;

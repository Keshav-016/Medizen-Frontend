import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userSlice";
import userCartReducer from "../features/userCartSlice";
import productReducer from "../features/productSlice";
import currentItemReducer from "../features/currentItemSlice";
import addressReducer from "../features/userAddressSlice";
import amdinReducer from "../features/adminDetailsSlice";
import adminAllCustomersReducers from "../features/adminAllCustomersSlice";
import userOrdersReducers  from "../features/userFinalOrderSlice";
import pharmacistOffersReducers  from "../features/pharmacistOffersSlice";
import pharmacistReducer  from "../features/pharmacistDetailsSlice";
import getPharmaciesSlice from "../features/getPharmaciesSlice";
import orderReducer from "../features/orderSlice";
import quotationsReducer from "../features/quotationsSlice";
import adminAllOrderReducer from "../features/adminAllOrderSlice";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

// interface StoreInterface {
//   user: usersInterface;
//   userCart: userCartStateInterface;
//   product: ProductStateInterface;
//   currentItem: any;
//   userAddress: UserAddressState;
//   admin: AdminStateInterface;
//   pharmacist: PharmacistDetailStateInterface;
//   pharmacies: PharmacyStateInterface;
//   orders: orderStateInterface;
//   quotations: QuotationStateInterface;
//   adminAllCustomer: adminAllCustomerStateType;
//   adminAllOrder: AllOrderStateInterface;
//   userOrders: userOrderStateInterface;
//   pharmacistOffers: PharmacistOfferStateInterface;
// }

  export const store:any = configureStore({
  reducer: {
    user: userReducer,
    userCart: userCartReducer,
    product: productReducer,
    currentItem: currentItemReducer,
    userAddress: addressReducer,
    admin: amdinReducer,
    pharmacist: pharmacistReducer,
    pharmacies: getPharmaciesSlice,
    orders: orderReducer,
    quotations: quotationsReducer,
    adminAllCustomer: adminAllCustomersReducers,
    adminAllOrder: adminAllOrderReducer,
    userOrders: userOrdersReducers,
    pharmacistOffers: pharmacistOffersReducers,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;

export const useAppDispatch: () => typeof store.dispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

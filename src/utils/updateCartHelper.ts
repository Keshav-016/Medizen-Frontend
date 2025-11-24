import { UserApplicationClient } from "../config/axiosInstance";
import { MedicineInterface } from "src/interfaces/medicineInterface";
import { CartItemInterface } from "src/interfaces/cartItemInterface";

export default async function (medicineId: string, quantity: number) {
  const rawData = await UserApplicationClient.put("/cart/update-cart", {
    medicineId,
    quantity,
  });
  return rawData.data.data.cartItems;
}

export const updateLocalStorage = (
  item: MedicineInterface,
  operation: string,
  qty?: number,
) => {
  let cartArr = JSON.parse(localStorage.getItem("cartArray")!) || [];
  const foundProduct = cartArr.find(
    (ele: CartItemInterface) => ele.medicineId._id === item._id
  );
  const foundIndex = cartArr.findIndex(
    (ele: CartItemInterface) => ele.medicineId._id === item._id
  );
  switch (operation) {
    case "add": {
      foundProduct
        ? foundProduct.quantity++
        : (cartArr = [
          ...cartArr,
          {
            medicineId: { ...item },
            quantity: 1,
          },
        ]);
      break;
    }
    case "minus": {
      cartArr[foundIndex].quantity > 1
        ? cartArr[foundIndex].quantity--
        : cartArr.splice(foundIndex, 1);
      break;
    }
    case "del": {
      cartArr.splice(foundIndex, 1);
      break;
    }
    case "update": {
      cartArr[foundIndex].quantity = qty;
      break;
    }
  }
  localStorage.setItem("cartArray", JSON.stringify(cartArr));
  return;
};

export const setLocalStorageCart = async () => {
  const cartItemsArray = JSON.parse(localStorage.getItem("cartArray")!);
  const cartBodyArr = cartItemsArray?.map((ele: CartItemInterface) => ({ medicineId: ele.medicineId._id, quantity: ele.quantity }));
  if (cartItemsArray?.length! >= 1) {
    localStorage.removeItem("cartArray");
    UserApplicationClient.put("cart/add-cart-data", { cartArr: cartBodyArr });
  }
};

import { CommonAddressInterface } from "./addressInterface";
import { usersInterface } from "./AddToCartInterface";

export interface PharmacyDataInterface {
  pharmacistId: usersInterface;
  _id: string;
  name: string;
  registration_no: string;
  address: CommonAddressInterface;
  certificates: string[];
  isApproved: boolean;
  updatedAt?: string;
}

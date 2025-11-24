import { AddressInterface } from "./addressInterface";
import { LocationInterface } from "./locationInterface";

export interface UserAddressInterface {
  userId: string;
  address: AddressInterface;
  location: LocationInterface;
  receiverName: string;
  phone: string;
  type: string;
  createdAt: string;
  updatedAt: string;
}

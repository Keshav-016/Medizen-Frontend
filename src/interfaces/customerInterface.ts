import { UserAddressInterface } from "./userAddressInterface";
export interface CustomerInterface {
  _id: string;
  name: string;
  addresses: UserAddressInterface[];
  image: string;
  phone: string;
  email: string;
  dob: Date;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
}

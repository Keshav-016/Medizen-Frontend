import { usersInterface } from "./AddToCartInterface";
import { PharmacyDataInterface } from "./pharmacyDataInterface";

export interface PharmacistInterface {
  pharmacistId: usersInterface;
  _id: string;
  name: string;
  image: string;
  email: string;
  phone: string;
  password: string;
  pharmacy: PharmacyDataInterface;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
}

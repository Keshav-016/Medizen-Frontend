import { MedicineInterface } from "./medicineInterface";
import { PharmacistInterface } from "./pharmacistInterface";
import { UserOrderInterface } from "./userOrderInterface";

export interface QuotationInterface {
  _id: string;
  pharmacist: PharmacistInterface;
  order: UserOrderInterface;
  medicines: {
    medicineId: MedicineInterface;
    quantity: number;
    isAvailable: boolean;
  }[];
  discount: number;
  notes: string;
  deliveryDate: string;
  deliverySlot: number;
  price: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

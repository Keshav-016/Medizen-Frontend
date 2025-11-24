import { OrderStatus } from "../enum/orderStatus";
import { CommonAddressInterface } from "./addressInterface";
import { LocationInterface } from "./locationInterface";
import { CustomerInterface } from "./customerInterface";
import { MedicineInterface } from "./medicineInterface";
import { QuotationInterface } from "./quotationInterface";

interface medicines {
  medicineId: MedicineInterface;
  quantity: number;
}

export interface UserOrderInterface {
  _id: string;
  customer?: CustomerInterface;
  medicines: medicines[];
  prescriptions: string[];
  status: OrderStatus;
  address: CommonAddressInterface;
  location: LocationInterface;
  quotation?: QuotationInterface;
  createdAt: string;
  updatedAt: string;
}

import { PharmacistInterface } from "./pharmacistInterface";
import { CustomerInterface } from "./customerInterface";
import { QuotationInterface } from "./quotationInterface";
import { UserOrderInterface } from "./userOrderInterface";

export interface FinalOrderDetailInterface {
  _id: string;
  userId: CustomerInterface;
  pharmacistId: PharmacistInterface;
  quotationId: QuotationInterface;
  orderId: UserOrderInterface;
  status: string;
  createdAt: string;
  updatedAt: string;
}

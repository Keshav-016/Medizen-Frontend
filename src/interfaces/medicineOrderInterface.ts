import { MedicineInterface } from "./medicineInterface";

export interface MedicineOrderInterface {
  medicineId: MedicineInterface;
  isAvailable: boolean;
  quantity: number;
}

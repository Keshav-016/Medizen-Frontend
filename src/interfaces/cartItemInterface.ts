import { MedicineInterface } from "./medicineInterface";

export interface CartItemInterface {
	medicineId: MedicineInterface;
	quantity: number;
}
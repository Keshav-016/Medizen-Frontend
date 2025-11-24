export interface MedicineInterface {
  _id: string;
  images: string[];
  name: string;
  price: number;
  isDiscounted: boolean;
  manufacturerName: string;
  type: string;
  packSizeLabel: string;
  compositions: string[];
}

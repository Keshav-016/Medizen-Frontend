import { MedicineInterface } from "./medicineInterface";
export interface usersInterface {
  addressId: string;
  createdAt: string;
  email: string;
  image: string;
  isBlocked: boolean;
  name: string;
  updatedAt: string;
  _id: String;
}

export interface ProductCartInterface {
  itemProduct: {
    compositions: string[];
    images: string[];
    isDiscounted: boolean;
    manufacturerName: string;
    name: string;
    packSizeLabel: string;
    price: number;
    type: string;
    _id: string;
  };
}

export interface MedicineDataInterface {
  compositions?: string[];
  images?: string[];
  isDiscounted?: boolean;
  manufacturerName?: string;
  name?: string;
  packSizeLabel?: string;
  price?: number;
  type?: string;
  _id?: string;
  previewBottom?: string;
  previewImage?: string;
  previewMiddle?: string;
  previewTop?: string;
}

export interface MedicineIdInterface {
  medicineId: MedicineDataInterface;
  quantity?: number
  _id?: string
}

export interface UserCartInterface {
  medicineId: MedicineInterface;
  quantity: number;
}

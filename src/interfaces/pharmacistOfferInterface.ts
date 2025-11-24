import { PharmacistInterface } from "./pharmacistInterface";

export interface PharmacistOfferInterface {
  _id: string;
  pharmacistId: PharmacistInterface;
  price: number;
  deliveryDate: string;
  deliverySlot: number;
}

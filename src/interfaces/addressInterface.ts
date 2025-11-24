export interface AddressInterface {
  building: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}
export interface LocationInterface {
  type: string;
  coordinates: number[];
}

export interface FullAddressInterface {
  address: AddressInterface;
  location: LocationInterface;
  receiverName?: string;
  phone?: string;
  type?: string;
}

export interface CommonAddressInterface {
  address: AddressInterface;
  location: LocationInterface;
}

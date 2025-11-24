export interface AdminInterface {
  name?: string;
  email?: string;
  password?: string;
  phone?: string;
  image: string;
  profile?: File |string |null;
  address?: {
    building: string;
    area: string;
    landmark: string;
    pin: string;
  };
}

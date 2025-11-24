import * as yup from "yup";

export const customerLoginSchema = yup.object().shape({
  email: yup.string().required("Please enter email id").email(),
});

export const customerProfileSchema = yup.object().shape({
  name: yup.string().min(4, "Minimum 4 characters required"),
  email: yup.string().required("Please enter email id").email(),
  phone: yup
    .string()
    .min(10, "Min 10 characters allowed")
    .max(10, "Max 10 characters allowed")
    .matches(/^[6-9]\d{9}$/, "Please enter a valid phone number"),
});

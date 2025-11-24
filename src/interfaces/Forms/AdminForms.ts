import * as yup from "yup";

export const adminLoginSchema = yup.object().shape({
  email: yup.string().required("Please enter valid Email Id").matches(/^\S+@\S+\.\S+$/ , "Please enter a valid email"),
  password: yup
    .string()
    .required("Please enter valid password")
    .min(5, "Minimum 5 characters requied"),
});

export const adminProfileSchema = yup.object().shape({
  email: yup.string().required("Please enter valid Email Id").email(),
  phone: yup
    .string()
    .min(10, "Min 10 characters allowed")
    .max(10, "Max 10 characters allowed")
    .matches(/^[6-9]\d{9}$/, "Please enter a valid phone number"),
  name: yup.string().min(4, "Minimum 4 characters required"),
  address: yup.string().min(4, "Minimum 4 characters required"),
});

import * as Yup from "yup";

// export const pharmacyRegistrationschema = Yup.object().shape({
//   pharmacyName: Yup.string().required("Pharmacy name is required"),
//   registration_no: Yup.string().required("Registration number is required"),
//   name: Yup.string().required("Name is required"),
//   phone: Yup.string().required("Phone number is required"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   password: Yup.string()
//     .min(6, "Password must be at least 6 characters")
//     .required("Password is required"),
//   streetAndNumber: Yup.string().required("Building address is required"),
//   place: Yup.string().required("Area is required"),
//   region: Yup.string().required("Landmark is required"),
//   postcode: Yup.string().required("Postal code is required"),
//   longitude: Yup.number().required("Longitude is required"),
//   latitude: Yup.number().required("Latitude is required"),
// });

// const FILE_SIZE = 5 * 1024 * 1024;
// const SUPPORTED_FORMATS = ["image/jpeg", "image/png"];

// export const fileschema = Yup.object().shape({
//   file: Yup.mixed()
//     .required("A file is required")
//     .test("fileSize", "File size is too large", (value) => {
//       return value && value.size <= FILE_SIZE;
//     })
//     .test("fileFormat", "Unsupported file format", (value) => {
//       return value && SUPPORTED_FORMATS.includes(value.type);
//     }),
// });

export const pharmaLogin = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  pass: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

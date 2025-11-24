import Swal, { SweetAlertIcon } from "sweetalert2";

const showAlert = (
  icon: SweetAlertIcon,
  text?: string,
  timer: number = 1500,
) => {
  Swal.fire({
    position: "center",
    icon: icon,
    title: text,
    showConfirmButton: false,
    timer,
  });
};

export default showAlert;

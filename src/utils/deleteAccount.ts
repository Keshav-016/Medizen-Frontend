import Swal from "sweetalert2";
import { UserApplicationClient } from "../config/axiosInstance";

const deleteUser = async () => {
  try {
    const rawData = await UserApplicationClient.delete('user/delete-customer');
    localStorage.removeItem("token");
    return rawData.data.message;
  } catch (e) {
    console.log(e);
  }
};

export default function () {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then(async (result) => {
    if (result.isConfirmed) {
      const res = await deleteUser();
      res === "success"
        ? Swal.fire({
          title: "Deleted!",
          text: "Your account has been deleted.",
          icon: "success",
        }).then((result) => {
          if (result.isConfirmed) location.reload();
        })
        : "";
    }
  });
}

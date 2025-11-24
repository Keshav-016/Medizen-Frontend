import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { NotifyTypeEnum } from '../enum/notifyTypeEnum';

const notify = (msg: string, type?: NotifyTypeEnum) =>
	toast(msg, {
		type: type ? type : "error",
		autoClose: 3000,
		pauseOnFocusLoss: false,
		hideProgressBar: true,
	});

const ToastNotify = () => {
	return (
		<ToastContainer />
	)
}

export default ToastNotify;
export { notify };
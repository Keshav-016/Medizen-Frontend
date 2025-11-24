import animation from "../assets/animations/error.json";
import Lottie from "react-lottie";

const ErrorPage = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh] bg-red ">
      <div className="max-w-[50vh]">
        <Lottie options={defaultOptions} />
      </div>
    </div>
  );
};

export default ErrorPage;

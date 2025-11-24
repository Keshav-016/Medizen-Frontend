import { Outlet } from "react-router-dom";
import PharmacistSubNav from "./PharmacistSubNav";
import Footer from "./Footer";
function PharmaSecondaryTemplate() {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#EBF6F9] pt-5">
      <PharmacistSubNav />
      <div className="mb-5">
        <Outlet />
      </div>
      <div className="flex justify-center mt-3">
        <Footer />
      </div>
    </div>
  );
}

export default PharmaSecondaryTemplate;

import { useState } from "react";
import ParmaciesModal from "./ParmaciesModal";
import { PharmacistInterface } from "src/interfaces/pharmacistInterface";

interface DataType {
  PharmacistData: PharmacistInterface;
}

const PharmaciesCard: React.FC<DataType> = ({ PharmacistData }) => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="mt-4">
      <div
        className="border w-[100%] rounded-xl gap-3 grid grid-cols-12  mt-3 p-4 bg-white cursor-pointer"
        onClick={() => {
          setShowModal(!showModal);
        }}
      >
        <div className="col-span-3">
          <h4 className="text-[0.9rem] text-[#737A83] mb-1">Pharmacy Name</h4>
          <h3 className="text-[0.94rem] text-[#000000] ">
            {PharmacistData?.pharmacy?.name}
          </h3>
        </div>

        <div className="col-span-2 ">
          <h4 className="text-[0.9rem] text-[#737A83] mb-1">Phone No</h4>
          <h3 className="text-[0.94rem] text-[#000000] ">
            {PharmacistData?.phone}
          </h3>
        </div>

        <div className="col-span-2">
          <h4 className="text-[0.9rem] text-[#737A83] mb-1">Pharmacist Name</h4>
          <h3 className="text-[0.94rem] text-[#000000] ">
            {PharmacistData?.name}
          </h3>
        </div>

        <div className="col-span-5">
          <h4 className="text-[0.9rem] text-[#737A83] mb-1">
            Pharmacy Address
          </h4>
          <h3 className="text-[0.94rem] text-[#000000] ">
            {PharmacistData?.pharmacy?.address?.address?.building +
              ", " +
              PharmacistData?.pharmacy?.address?.address?.area +
              ", " +
              PharmacistData?.pharmacy?.address?.address?.city +
              ", " +
              PharmacistData?.pharmacy?.address?.address?.state +
              ", " +
              PharmacistData?.pharmacy?.address?.address?.pincode}
          </h3>
        </div>
      </div>
      {showModal && (
        <ParmaciesModal
          onClose={() => setShowModal(false)}
          PharmacistData={PharmacistData}
        />
      )}
    </div>
  );
};

export default PharmaciesCard;

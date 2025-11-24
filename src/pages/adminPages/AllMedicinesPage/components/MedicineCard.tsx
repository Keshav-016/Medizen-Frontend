import React from "react";
import notFound from "../../../../assets/images/not_found.jpg";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import handleConfirmAlert from "../../../../utils/ConfirmTemplate";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { deleteProducts } from "../../../../features/productSlice";
import { useState } from "react";
import showAlert from "../../../../components/showAlert";
import MedicineModal from "./MedicineModal";
import { useAppDispatch } from "../../../../app/store";

const options = ["Delete", "Edit"];

export interface MedicineDataType {
  image: string;
  page?: number;
  id?: string;
  name: string;
  price?: number;
  manufacturer: string;
  packSizeLabel: string;
  compositions: string[];
}

const MedicineCard = (props: MedicineDataType) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [showModal, setShowModal] = useState(false);
  const open = Boolean(anchorEl);
  const dispatch = useAppDispatch();

  const handleMedsDelete = () => {
    handleConfirmAlert(
      "question",
      "",
      "Are you sure, you want to delete ?",
      "Delete",
      () => {
        dispatch(deleteProducts(props?.id));
        showAlert("success", "Medicine has been successfully deleted");
      }
    );
  };

  const handleMedsEdit = () => {
    setShowModal(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleEditDelete = (option: string) => {
    option === "Edit" ? handleMedsEdit() : handleMedsDelete();
    handleClose();
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const imgElement = e.target as HTMLImageElement;
    imgElement.src = notFound;
  };

  return (
    <div className="border rounded-2xl gap-3 grid grid-cols-12 p-5 mt-3 bg-white ">
      {showModal && (
        <MedicineModal
          onClose={() => setShowModal(false)}
          oldMedicineData={props}
        />
      )}

      <div className="h-[60px]  w-[60px] bg-product-bg rounded-lg col-span-1 flex justify-center items-center">
        <img
          src={`${props?.image}`}
          className=" w-full h-full"
          onError={handleError}
        />
      </div>

      <div className="ms-5 col-span-2">
        <h3 className="text-[0.94rem] text-[#000000] mb-1 overflow-x-scroll text-nowrap no-scrollbar">
          {props?.name}
        </h3>
        <h3 className="text-[0.9rem] text-[#1444EF] ">MRP : ₹{props?.price}</h3>
      </div>

      <div className="col-span-3 flex items-start flex-col">
        <h4 className="text-[0.9rem] text-[#737A83] mb-1">Manufacturer</h4>
        <h3 className="text-[0.94rem] text-[#000000] ">
          {props?.manufacturer}
        </h3>
      </div>

      <div className="col-span-2">
        <h4 className="text-[0.9rem] text-[#737A83] mb-1">Pack Size Label</h4>
        <h3 className="text-[0.94rem] text-[#000000] overflow-x-scroll text-nowrap no-scrollbar ">
          {props?.packSizeLabel}
        </h3>
      </div>

      <div className="col-span-3 w-[100%]">
        <h4 className="text-[0.9rem] text-[#737A83] mb-1">Compositions</h4>
        {props?.compositions?.map((item: string, index: number) => {
          return (
            <h3 key={index} className="text-[0.94rem] text-[#000000] truncate">
              {item}
            </h3>
          );
        })}
      </div>

      <div className=" flex justify-center items-center h-[100%]">
        <div>
          <IconButton
            aria-label="more"
            id="long-button"
            aria-controls={open ? "long-menu" : undefined}
            aria-expanded={open ? "true" : undefined}
            aria-haspopup="true"
            onClick={(e: any) => setAnchorEl(e.target)}
          >
            <MoreVertIcon />
          </IconButton>
          <Menu
            id="long-menu"
            MenuListProps={{
              "aria-labelledby": "long-button",
            }}
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
          >
            {options.map((option) => (
              <MenuItem
                key={option}
                onClick={() => {
                  handleEditDelete(option);
                }}
              >
                {option}
              </MenuItem>
            ))}
          </Menu>
        </div>
      </div>
    </div>
  );
};

export default MedicineCard;

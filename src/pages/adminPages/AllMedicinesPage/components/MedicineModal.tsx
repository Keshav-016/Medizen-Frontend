import { useCallback, useRef, useState } from "react";
import Button from "../../../../components/Button";
import GenericInput from "../../../../components/GenericInput";
import { RxCross2 } from "react-icons/rx";
import { notify } from "../../../../utils/ToastNotify";
import showAlert from "../../../../components/showAlert";
import { FileRejection, useDropzone } from "react-dropzone";
import { IoClose } from "react-icons/io5";
import { MedicineDataType } from "./MedicineCard";
import { updateProducts } from "../../../../features/productSlice";
import { useDispatch } from "react-redux";
import { UserApplicationClientMedia } from "../../../../config/axiosInstance";

const MedicineModal = ({
  onClose,
  oldMedicineData,
}: {
  onClose: () => void;
  oldMedicineData: MedicineDataType;
}) => {
  const dispatch = useDispatch();
  const modalRef = useRef<HTMLDivElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [paths, setPaths] = useState<string[]>([]);
  const closeModal = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current === e.target) {
      onClose();
    }
  };

  const medicineName = useRef<HTMLInputElement>(null);
  const priceRef = useRef<HTMLInputElement>(null);
  const packageRef = useRef<HTMLInputElement>(null);
  const manufacturerRef = useRef<HTMLInputElement>(null);
  const compositionRef = useRef<HTMLInputElement>(null);

  const [compositions, setCompositions] = useState<string[]>([
    ...oldMedicineData.compositions,
  ]);

  const addCompositions = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const compositionValue = compositionRef.current?.value.trim();
    if (e.code === "Enter" && compositionValue) {
      e.preventDefault();
      if (!compositions.includes(compositionValue)) {
        setCompositions([...compositions, compositionValue]);
      }
      e.currentTarget.value = "";
    }
  };

  const deleteTag = (val: string) => {
    let remainComposition = compositions.filter((item) => item !== val);
    setCompositions(remainComposition);
  };

  const editMedicine = () => {
    if (
      !medicineName.current?.value?.trim() ||
      !priceRef.current?.value?.trim() ||
      !packageRef.current?.value?.trim() ||
      !manufacturerRef.current?.value?.trim() ||
      !compositions.length
    ) {
      notify("Please fill in all the fields.");
      return;
    }
    const priceValue = parseInt(priceRef.current?.value.trim() || "0", 10);
    if (priceValue <= 0) {
      notify("Price must be a positive number.");
      return;
    }
    const medsObj = {
      name: medicineName.current?.value.trim(),
      price: priceRef.current?.value.trim(),
      packSizeLabel: packageRef.current?.value.trim(),
      compositions: compositions,
      manufacturerName: manufacturerRef?.current?.value.trim(),
      id: oldMedicineData?.id,
    };
    dispatch(updateProducts(medsObj));
    onClose();
  };

  const addMedicine = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      e.preventDefault();
      if (
        !medicineName.current?.value?.trim() ||
        !priceRef.current?.value?.trim() ||
        !packageRef.current?.value?.trim() ||
        !manufacturerRef.current?.value?.trim() ||
        !compositions.length
      ) {
        notify("Please fill in all the fields.");
        return;
      }

      const priceValue = parseInt(priceRef.current?.value.trim() || "0", 10);
      if (priceValue <= 0) {
        notify("Price must be a positive number.");
        return;
      }

      const formData = new FormData();
      files.forEach((file) => formData.append("medicine", file));
      formData.append("name", medicineName.current?.value.trim() || "");
      formData.append("price", priceRef.current?.value.trim() || "");
      formData.append("packSizeLabel", packageRef.current?.value.trim() || "");
      formData.append(
        "manufacturerName",
        manufacturerRef.current?.value.trim() || ""
      );
      formData.append("compositions", JSON.stringify(compositions));
      const response = await UserApplicationClientMedia.post(
        "medicines/add-medicine",
        formData
      );
      onClose();
      showAlert("success", "Successfully added");
      return response;
    } catch (err) {
      console.error(err);
      showAlert("error", "Failed to add medicine. Please try again.");
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[], _rejectedFiles: FileRejection[]) => {
      if (acceptedFiles.length) {
        setFiles((previousFiles: File[]) => [
          ...previousFiles,
          ...acceptedFiles.map((file) =>
            Object.assign(file, { preview: URL.createObjectURL(file) })
          ),
        ]);
        setPaths((previous) => [
          ...previous,
          ...acceptedFiles.map((file) => URL.createObjectURL(file)),
        ]);
      }
    },
    []
  );

  const removeFile = (name: string, index: number) => {
    setFiles((files) => files.filter((file) => file.name !== name));
    paths.splice(index, 1);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png", ".jpg"],
    },
  });
  return (
    <>
      <div
        ref={modalRef}
        onClick={closeModal}
        className="fixed inset-0 bg-black bg-opacity-30  backdrop-blur-sm flex z-20 "
      >
        <div className=" bg-white rounded-2xl m-auto p-7 flex-col gap-5 items-center w-[400px]">
          <div className="flex justify-between">
            <h2 className="text-[1.2rem] font-medium">Add New Medicine</h2>
            <button
              className="border border-gray-300 rounded-md px-1 "
              onClick={onClose}
            >
              <RxCross2 />
            </button>
          </div>

          <form className="mt-4">
            <GenericInput
              inputLabel={"Medicine Name "}
              placeholder={"Dolo 650mg Strip Of 15 Tablets"}
              type={"text"}
              ref={medicineName}
              defaultValue={oldMedicineData.name}
            />

            <div className="flex flex-col gap-1 py-2">
              <p className=" font-default-font-family text-text-grey text-[0.8rem]">
                Price
              </p>
              <div className="relative border-[0.1rem] border-[#C0CAD4] rounded-md">
                <span className="absolute top-[12px] left-2">₹</span>
                <input
                  type="number"
                  placeholder="210"
                  ref={priceRef}
                  defaultValue={oldMedicineData.price}
                  className=" outline-none ms-6 font-default-font-family w-[80%] placeholder-[#ABABB2] placeholder-font-[0.5rem] lg:py-[0.8rem] py-[0.4rem] text-[0.9rem] font-medium"
                />
              </div>
            </div>

            <div>
              <GenericInput
                inputLabel={"Pack_size_label"}
                placeholder={"Strip Of 10 Tablets"}
                type={"text"}
                ref={packageRef}
                defaultValue={oldMedicineData.packSizeLabel}
              />
            </div>
            <div>
              <GenericInput
                inputLabel={"Manufacturer"}
                placeholder={"Manufacturer Name"}
                type={"text"}
                ref={manufacturerRef}
                defaultValue={oldMedicineData.manufacturer}
              />
            </div>
            <div className="mt-2">
              <h3 className="  text-xs text-gray-500">Composition</h3>
              <div className="flex ">
                <div className=" mt-1 text-sm p-1 gap-1 rounded-md w-[100%] border border-[#C0CAD4] flex flex-wrap">
                  {compositions?.map((item, index) => {
                    return (
                      <div
                        className="bg-[#DBE0F1] outline-none border-none rounded-sm px-2 m-1 flex items-center max-w-[130px]"
                        key={index}
                      >
                        <div className="max-w-[100px] truncate text-[0.94rem] text-[#1444EF]">
                          {item}{" "}
                        </div>
                        <h3
                          onClick={() => deleteTag(item)}
                          className="border border-[#DBE0F1]  px-1 cursor-pointer"
                        >
                          {" "}
                          <RxCross2 />
                        </h3>
                      </div>
                    );
                  })}
                  <input
                    className=" outline-none ms-2 font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] lg:py-[0.7rem] py-[0.4rem] text-[0.9rem] w-[90%] font-medium"
                    type="text"
                    placeholder="Paracetamol"
                    ref={compositionRef}
                    onKeyDown={addCompositions}
                  />
                </div>
              </div>
            </div>
            {!oldMedicineData.image && (
              <section className="border border-dashed border-[#C0CAD4] rounded-md mt-4">
                <div {...getRootProps({ className: "dropzone" })}>
                  <input {...getInputProps()} />

                  <div className="p-3 cursor-pointer">
                    <p className="w-fit text-[14px] text-text-grey  mx-auto">
                      Drop meds image here!
                    </p>
                    <p className="w-fit text-[10px] text-[#ABABB2] mx-auto">
                      (File type: .png, .jpg)
                    </p>
                    <p className="text-[1.5rem] w-fit mx-auto">+</p>
                  </div>
                </div>
                <aside>
                  <ul className=" grid sm:grid-cols-4 grid-cols-2 justify-items-center align-center ms-6 items-center ">
                    {files.map((file, index) => (
                      <li
                        key={file.name}
                        className=" font-default-font-family text-[0.7rem] font-bold bg-[#f5f5f5] rounded-sm mb-3"
                      >
                        <div className="m-1">
                          <button
                            type="button"
                            onClick={() => removeFile(file.name, index)}
                            className=" bg-[#1444ef] text-white text-[8px] p-1 rounded-[50%]"
                          >
                            <IoClose />
                          </button>
                        </div>
                        <img
                          src={paths[index]}
                          className="h-[50px] mx-auto"
                          onLoad={() => {
                            URL.revokeObjectURL(paths[index]);
                          }}
                        />
                        <div className="w-[100%] text-center pb-2 text-[#1444ef] px-1">
                          {file.name}
                        </div>
                      </li>
                    ))}
                  </ul>
                </aside>
              </section>
            )}
            <div className="p-1 mt-5">
              {oldMedicineData.name ? (
                <Button onClick={editMedicine} type={"button"}>
                  Update Now!
                </Button>
              ) : (
                <Button onClick={addMedicine} type={"button"}>
                  Add Now!
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default MedicineModal;

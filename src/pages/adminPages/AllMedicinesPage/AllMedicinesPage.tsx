import MedicineCard from "./components/MedicineCard";
import ReactPagination from "../../../components/ReactPaginate";
import MedicineModal from "./components/MedicineModal";
import { fetchProductLists } from "../../../features/productSlice";
import Footer from "../../../components/Footer";
import ErrorPage from "../../../components/ErrorPage";
import Loader from "../../../components/Loader";
import NothingToShow from "../../../components/NothingToShow";
import { useAppDispatch, useAppSelector } from "../../../app/store";
import { MedicineInterface } from "../../../interfaces/medicineInterface";
import { useEffect, useState } from "react";
import { Slide } from "react-awesome-reveal";

const AllMedicinesPage = () => {
  const medsData = {
    image: "",
    name: "",
    manufacturer: "",
    packSizeLabel: "",
    compositions: [],
  };
  const [showModel, setShowModal] = useState(false);
  const dispatch = useAppDispatch();
  const [page, setPage] = useState(0);
  const [searchedName, setSearchedName] = useState<string>("");
  const [debounceValue, setDebounceValue] = useState<string>("");
  const medicineData = useAppSelector((state) => state?.product?.data);
  const total = useAppSelector((state) => state?.product?.total);
  const medicineDataIsLoading = useAppSelector(
    (state) => state?.product?.isLoading
  );
  const medicineDataIsError = useAppSelector(
    (state) => state?.product?.isError
  );

  useEffect(() => {
    dispatch(
      fetchProductLists({
        page,
        searchedMedicine: searchedName.trim(),
      })
    );
  }, [page, searchedName]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchedName(debounceValue);
      setPage(0);
    }, 800);
    return () => clearTimeout(timeout);
  }, [debounceValue]);

  return (
    <div className="bg-[#EBF6F9] flex flex-col min-h-[calc(100vh-80px)]">
      <div className="overflow-x-scroll no-scrollbar">
        <div className="px-2 min-w-[760px] max-w-[1200px] mx-auto">
          <div className="flex w-[100%] justify-between mt-6 mb-3">
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="search"
                className="block w-full p-2 px-10 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-white outline-none"
                placeholder="Search..."
                onChange={(e) => setDebounceValue(e.target.value)}
                required
              />
            </div>

            <button
              className="border border-[none] rounded-lg p-2 px-3 bg-blue-700 text-start text-white"
              onClick={() => setShowModal(true)}
            >
              + Add New Medicines
            </button>
          </div>
          {showModel && (
            <MedicineModal
              onClose={() => setShowModal(false)}
              oldMedicineData={medsData}
            />
          )}
          {medicineDataIsLoading && <Loader />}
          {medicineDataIsError && <ErrorPage />}
          {!medicineData?.length && <NothingToShow />}
          <div className="w-[100%] max-h-[67vh] justify-center overflow-y-scroll no-scrollbar">
            {medicineData?.length ? (
              medicineData?.map((item: MedicineInterface, index: number) => {
                const imageUrl = item.images?.[0];
                let processedImageUrl = "";

                if (imageUrl && typeof imageUrl === "string") {
                  const imageName = imageUrl.includes("http")
                    ? imageUrl.split("/").pop()
                    : imageUrl;
                  processedImageUrl = `${import.meta.env.VITE_API_BASE_URL}images/medicine/${imageName}`;
                } else {
                  processedImageUrl = `${import.meta.env.VITE_API_BASE_URL}images/medicine/default.png`;
                }

                return (
                  <Slide delay={200 * index} triggerOnce={true} key={item._id}>
                    <MedicineCard
                      image={processedImageUrl}
                      page={page}
                      id={item._id}
                      name={item.name}
                      price={item.price}
                      manufacturer={item.manufacturerName}
                      packSizeLabel={item.packSizeLabel}
                      compositions={item.compositions}
                    />
                  </Slide>
                );
              })
            ) : (
              <div className="flex justify-center items-center h-[70vh]">
                No such medicine Found
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="gap-5 mt-auto mx-auto">
        <div className="my-8">
          <ReactPagination total={total} setPage={setPage} />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default AllMedicinesPage;

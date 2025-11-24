import { useEffect, useState } from "react";
import PharmaciesCard from "./components/PharmaciesCard";
import Footer from "../../../components/Footer";
import ReactPagination from "../../../components/ReactPaginate";
import PharmaciesUnapproved from "./components/PharmaciesUnapproved";
import { getPharmaciesDetails } from "../../../features/getPharmaciesSlice";
import Loader from "../../../components/Loader";
import NothingToShow from "../../../components/NothingToShow";
import ErrorPage from "../../../components/ErrorPage";
import { useAppDispatch, useAppSelector } from "../../../app/store";
import { PharmacistInterface } from "src/interfaces/pharmacistInterface";
import useReactpagination from "../../../components/useReactpagination";

const AllPharmaciesPage = () => {
  const [page, setPage] = useReactpagination(0);
  const total = useAppSelector((state) => state.pharmacies.total);
  const [searchedName, setSearchedName] = useState<string>("");
  const [debounceValue, setDebounceValue] = useState<string>("");
  const pharmaciesData = useAppSelector((state) => state.pharmacies.data);

  const pharmaciesDataIsLoading = useAppSelector(
    (state) => state.pharmacies.isLoading
  );
  const pharmaciesDataIsError = useAppSelector(
    (state) => state.pharmacies.isError
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(
      getPharmaciesDetails({
        page,
        searchedPharmacy: searchedName.trim(),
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
    <div className=" bg-[#EBF6F9] min-h-[calc(100vh-80px)] flex flex-col">
      <div className=" overflow-x-scroll no-scrollbar">
        <div className="min-w-[760px] max-w-[1200px] mx-auto">
          <div className="flex px-2 justify-between mt-6">
            <h3 className="my-auto">All Pharmacies</h3>
            <div>
              <form className="max-w-md mx-auto">
                <div className="relative ">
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
                    onChange={(e) => setDebounceValue(e.target.value)}
                    id="default-search"
                    className="block w-full p-2 px-10 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-white outline-none"
                    placeholder="Pharmacy Name..."
                    required
                  />
                </div>
              </form>
            </div>
          </div>

          {pharmaciesDataIsLoading && <Loader />}
          {pharmaciesDataIsError && <ErrorPage />}
          {!pharmaciesDataIsLoading &&
            !pharmaciesDataIsError &&
            !pharmaciesData?.length && <NothingToShow />}
          {!pharmaciesDataIsLoading &&
            !pharmaciesDataIsError &&
            pharmaciesData?.length && (
              <div className="px-2 max-w-[1200px] mt-3 max-h-[67vh] overflow-scroll no-scrollbar">
                {pharmaciesData.map((item: PharmacistInterface) =>
                  item.pharmacy?.isApproved ? (
                    <PharmaciesCard PharmacistData={item} key={item?._id} />
                  ) : (
                    <PharmaciesUnapproved
                      PharmacistData={item}
                      key={item?._id}
                    />
                  )
                )}
              </div>
            )}
        </div>
      </div>

      <div className="mt-auto mx-auto">
        <div className="my-8">
          <ReactPagination total={!total ? 0 : total / 10} setPage={setPage} />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default AllPharmaciesPage;

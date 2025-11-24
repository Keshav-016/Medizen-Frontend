import ProductCards from "../../../components/ProductCards";
import { useEffect, useState } from "react";
import { fetchProductLists } from "../../../features/productSlice";
import ReactPaginate from "../../../components/ReactPaginate";
import { FaMagnifyingGlass } from "react-icons/fa6";
import NothingToShow from "../../../components/NothingToShow";
import { useAppDispatch, useAppSelector } from "../../../app/store";
import { MedicineDataInterface } from "src/interfaces/AddToCartInterface";
import useReactpagination from "../../../components/useReactpagination";

const Products = () => {
  const productList = useAppSelector((state) => state.product);
  const [page, setPage] = useReactpagination(0);
  const [searchedName, setSearchedName] = useState<string>("");
  const [debounceValue, setDebounceValue] = useState<string>("");
  const total = useAppSelector((state) => state?.product?.total);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(
      fetchProductLists({
        page,
        searchedMedicine: searchedName.trim(),
      })
    );
  }, [searchedName, page]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchedName(debounceValue);
      setPage(0);
    }, 800);
    return () => clearTimeout(timeout);
  }, [debounceValue]);

  return (
    <div className=" md:px-[5rem] lg:px-44 bg-[#EBF6F9] flex flex-col justify-start items-center min-h-[calc(100vh-80px)] ">
      <div className="flex justify-start gap-3 bg-white rounded-md items-center px-3 mt-10 xl:hidden mx-auto w-[90%]">
        <FaMagnifyingGlass className="text-[1.3rem] " />
        <input
          type={"text"}
          className=" w-[100%] p-2 rounded-md font-default-font-family outline-none "
          placeholder="search 'Azithral'"
          onChange={(e) => setDebounceValue(e.target.value)}
        />
      </div>
      <div className=" grid xl:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 justify-items-center content-center max-w-[1400px] mx-auto sm:pb-10 gap-10 mt-10">
        {productList?.data?.length! < 1 ? (
          <div className=" col-span-12 flex h-[80vh] justify-center">
            <NothingToShow />
          </div>
        ) : (
          productList?.data?.map((item: MedicineDataInterface) => (
            <ProductCards itemProduct={item} key={item._id} />
          ))
        )}
      </div>

      <div className="w-[100%] pb-20 mt-5 text-center ">
        <ReactPaginate setPage={setPage} total={!total ? 0 : total / 10} />
      </div>
    </div>
  );
};

export default Products;

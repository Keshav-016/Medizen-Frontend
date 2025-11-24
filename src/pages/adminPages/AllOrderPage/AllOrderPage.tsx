import CustomerData from "./components/CustomerData";
import ReactPaginate from "../../../components/ReactPaginate";
import Footer from "../../../components/Footer";
import { useAppSelector } from "../../../app/store";
import useReactpagination from "../../../components/useReactpagination";

const AllOrderPage = () => {
  const [page, setPage] = useReactpagination(0);
  const total = useAppSelector((state) => state.adminAllOrder.total);

  return (
    <div className="bg-[#EBF6F9] min-h-[calc(100vh-80px)] pt-10 flex flex-col">
      <CustomerData page={page} />
      <div className="mx-auto mt-auto gap-5 ">
        <div className=" my-8">
          <ReactPaginate total={total ? total / 10 : 0} setPage={setPage}  />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default AllOrderPage;

import { useNavigate } from "react-router-dom";
import { UserOrderInterface } from "../../../../interfaces/userOrderInterface";
import ROUTES from "../../../../utils/routes";

const AllOrdersCards = ({ item }: { item: UserOrderInterface }) => {
  const navigate = useNavigate();
  return (
    <div
      className="grid grid-cols-12 bg-white text-[0.94rem] min-h-[8vh] ps-5 p-1 border-t"
      key={item?._id}
      onClick={() => navigate(`${ROUTES.ADMIN.ORDER_PREVIEW}?id=${item?._id}`)}
    >
      <div className="col-span-3 py-2 me-3 truncate">{item?._id}</div>
      <div className="col-span-2 py-2 truncate">{item?.customer?.name}</div>

      <div className="col-span-2 py-2">{item?.createdAt.slice(0, 10)}</div>

      <div className="col-span-3  py-2 me-10">{item?.address?.address?.building ? `${item?.address?.address?.building + ", " + item?.address?.address?.area + ", " + item?.address?.address?.city + ", " + item?.address?.address?.country + " Pin:" + item?.address?.address?.pincode}` : "No address found!"}</div>

      <div className="col-span-2 my-auto text-[0.9rem]">
        <button
          className={`py-1 px-2 rounded text-white ${item.status === "confirmed" ? "bg-yellow-600" : item.status === "delivered" ? "bg-green-600" : " bg-red"}`}
        >
          {item?.status === "pending"
            ? "NEW ORDER"
            : item?.status.toUpperCase()}
        </button>
      </div>
    </div>
  );
};

export default AllOrdersCards;

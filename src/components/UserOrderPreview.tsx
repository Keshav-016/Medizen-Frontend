import { useEffect, useState } from "react";
import { GoTriangleRight } from "react-icons/go";
import ImageModal from "./ImageModal";
import { UserOrderInterface } from "../interfaces/userOrderInterface";
import { QuotationInterface } from "../interfaces/quotationInterface";
import { PharmacistInterface } from "../interfaces/pharmacistInterface";
import { UserApplicationClient } from "../config/axiosInstance";
import { OrderStatus } from "../enum/orderStatus";
import RatingModal from "./RatingModal";

interface DeliveryDataInterface {
  quotation: QuotationInterface;
  pharmacist: PharmacistInterface;
}

const UserOrderPreview = ({
  subHeading,
  userOrder,
}: {
  subHeading: string;
  userOrder?: UserOrderInterface | null;
}) => {
  const [isRatingModalOpen, setIsRatingModalOpen] = useState<boolean>(false);
  const [deliverydata, setDeliveryData] =
    useState<DeliveryDataInterface | null>(null);
  let total = 0;
  userOrder?.medicines.map((meds) => {
    total = total + Number(meds?.medicineId?.price) * meds.quantity;
    total = parseFloat(total.toFixed(2));
  });
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const getDeliveryData = async () => {
    try {
      if (userOrder?._id) {
        const rawData = await UserApplicationClient.get(
          `order/get-order-user?orderId=${userOrder?._id}`
        );
        setDeliveryData(rawData.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const dateView = (date: Date) => {
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const hour = date.getHours();
    const convertedHour = hour > 12 ? hour - 12 : hour;
    const minutes = date.getMinutes();

    return `${month} ${day}, ${year}  \u00A0 ${convertedHour}:${minutes} ${hour < 12 ? "AM" : hour < 24 ? "PM" : "AM"}`;
  };

  const cartvalue =
    deliverydata?.quotation &&
    Math.round(
      deliverydata?.quotation?.medicines
        .filter((medicine) => medicine?.isAvailable === true)
        .reduce(
          (total, medicine) =>
            (total += Number(medicine?.medicineId?.price) * medicine?.quantity),
          0
        )
    );
  const discount = cartvalue && deliverydata.quotation.discount;
  const discountPercent = discount && Math.round((discount / cartvalue) * 100);

  useEffect(() => {
    getDeliveryData();
  }, [userOrder?._id]);

  return (
    <>
      <div className="w-[100%] bg-white rounded-md lg:p-5 p-4 ]">
        <div className="flex justify-between">
          <h1 className="lg:text-3xl md:text-[1.5rem] text-[1.4rem]  font-default-font-family text-semibold">
            {subHeading}
          </h1>
          {userOrder?.status === OrderStatus.DELIVERED && (
            <button
              onClick={() => setIsRatingModalOpen(true)}
              className="me-3 border px-2 border-[#1444EF] text-[#1444EF] rounded-md"
            >
              Rate
            </button>
          )}
        </div>
        <div className="flex flex-col gap-0">
          <div className=" flex sm:flex-row flex-col gap-2 sm:gap-0 justify-between font-default-font-family bg-gray-bg my-5 sm:p-5 p-2 rounded-md text-[0.8rem] lg:text-[0.9rem] bg-[#e1e1e1]">
            <div className="flex flex-col ">
              <span className=" text-[#848a8f]">OrderID</span>
              <span>{userOrder?._id}</span>
            </div>
            <div className="flex flex-col">
              <span className=" text-[#848a8f]">Placed On</span>
              <span>{userOrder?.createdAt.slice(0, 10)}</span>
            </div>
          </div>

          <div className="grid grid-cols-12 font-default-font-family rounded-md text-[0.8rem] lg:text-[0.9rem]">
            <div className=" col-span-9 sm:col-span-10">
              {userOrder?.status !== "pending" ? (
                <div className="grid grid-cols-12">
                  <div className="flex flex-col col-span-12 sm:col-span-6">
                    <span className="text-[#848a8f]">Deliverey Date</span>
                    <span>
                      {dateView(
                        new Date(userOrder?.quotation?.deliveryDate as string)
                      )}
                    </span>
                  </div>
                  <div className="flex flex-col col-span-12 sm:col-span-6">
                    <span className=" text-[#848a8f] ">Seller Name</span>
                    <span>
                      {userOrder?.quotation?.pharmacist.pharmacy.name}
                    </span>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>

            <div
              className={`lg:px-3 lg:py-1 h-fit w-fit ms-auto my-auto p-1 text-white rounded-md text-[0.9rem] col-span-3 sm:col-span-2 ${userOrder?.status === "pending" ? "bg-[#E47917]" : userOrder?.status === "confirmed" ? "bg-[#C6791F]" : userOrder?.status === "delivered" ? "bg-[#1DAD23]" : "bg-red"}`}
            >
              {userOrder?.status}
            </div>
          </div>

          <div>
            <ul className=" pb-5 text-[0.9rem]">
              {userOrder?.medicines?.map((item) => (
                <div
                  key={item?.medicineId?._id}
                  className=" font-default-font-family mt-3  text-gray-500 list-disc text-[0.7rem] sm:text-[0.9rem]"
                >
                  <li className="grid  grid-cols-12">
                    <span className="flex sm:col-span-5 col-span-8 ">
                      <span className="mt-1">
                        <GoTriangleRight />
                      </span>
                      {item?.medicineId?.name}
                    </span>
                    <span className="sm:col-span-7 col-span-4 ">
                      QTY :{item?.quantity}
                    </span>
                  </li>
                </div>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-12 items-start justify-center font-default-font-family sm:py-5 py-2 rounded-md text-[0.8rem] lg:text-[0.9rem] w-[100%]">
            <div className="flex flex-col  sm:col-span-3 col-span-12 sm:w-[80%] w-[100%]">
              <span className=" text-[#848a8f]">Shipment Total:</span>
              <span>₹ {cartvalue ?? total}</span>
            </div>
            <div className="flex flex-col sm:col-span-5 col-span-12 py-2 md:py-0 ">
              <span className=" text-[#848a8f]">Shipment Address:</span>
              <div className="pe-2 xl:pe-10">
                {userOrder?.address?.address.building},
                {userOrder?.address?.address.area},
                {userOrder?.address?.address.city},
                {userOrder?.address?.address.state},
                {userOrder?.address?.address.country}, Pin -{" "}
                {userOrder?.address?.address.pincode}
              </div>
            </div>

            <div
              className={`${userOrder?.prescriptions?.length! > 0 ? "flex flex-col sm:col-span-4 col-span-12 mt-1 sm:mt-0 text-[#848a8f] " : "flex flex-col sm:col-span-4 text-gray-300 col-span-12 mt-1 sm:mt-0"}`}
            >
              <span>
                Prescription Uploaded:
                <div className="flex justify-start gap-3">
                  {userOrder?.prescriptions?.map((meds, index) => (
                    <div
                      key={index}
                      className="relative group cursor-pointer"
                      onClick={() => {
                        setOpen(true);
                        setImage(
                          `${import.meta.env.VITE_API_BASE_URL}images/${meds}`
                        );
                      }}
                    >
                      <img
                        className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 object-cover shadow-sm transition-all duration-300 group-hover:shadow-lg group-hover:scale-105 group-hover:border-blue-300"
                        src={`${import.meta.env.VITE_API_BASE_URL}images/${meds}`}
                        alt="Prescription Image"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/placeholder-prescription.png";
                        }}
                      />
                      {/* Overlay with zoom icon */}
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <svg
                            className="w-6 h-6 text-white drop-shadow-lg"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                            />
                          </svg>
                        </div>
                      </div>
                      {/* Badge indicator */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center shadow-md">
                        {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              </span>
            </div>
          </div>

          {userOrder?.status === "delivered" ? (
            <>
              <div className=" flex flex-col justify-between font-default-font-family bg-[#f5f5f5] sm:p-5 p-2 rounded-md text-[0.8rem] lg:text-[0.9rem]">
                <div>
                  <h1 className="lg:text-xl sm:text-[1.2rem] text-[1.1rem] font-default-font-family text-semibold">
                    Bill Summary
                  </h1>
                </div>
                <div className="flex flex-col gap-[0.05rem] mt-3">
                  <div className="flex flex-row justify-between">
                    <span className=" text-[#737A83]">Cart Value:</span>
                    <span>₹ {cartvalue}</span>
                  </div>
                  <div className="flex flex-row justify-between">
                    <span className=" text-[#737A83]">Delivery charges:</span>
                    <span>₹ 50.0</span>
                  </div>
                  <div className="flex flex-row justify-between">
                    <span className=" text-[#737A83]">Handling Charges:</span>
                    <span>₹ 50.0</span>
                  </div>
                  <div className="flex flex-row justify-between">
                    <span className=" text-[#737A83]">Discount:</span>
                    <span>
                      ₹ {discount} ({discountPercent}%)
                    </span>
                  </div>
                  <div className="flex flex-row justify-between">
                    <span className=" text-[#737A83] text-[1.1rem] font-medium">
                      Total:
                    </span>
                    <span className="text-[1.1rem] font-medium">
                      ₹ {deliverydata?.quotation?.price}
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            ""
          )}
        </div>
      </div>
      {open && <ImageModal setOpen={setOpen} open={open} image={image} />}
      {isRatingModalOpen && (
        <RatingModal
          onClose={() => setIsRatingModalOpen(false)}
          onSubmit={(rating: any) => {
            console.log(rating);
          }}
        />
      )}
    </>
  );
};

export default UserOrderPreview;

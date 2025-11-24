import DemoImage from "../assets/images/demoMedicine.png";
import notFound from "../assets/images/not_found.jpg";
import { addToCart, decreaseQuantity } from "../features/userCartSlice";
import AddToCartBtn from "./AddToCartBtn";
import React from "react";
import { Link } from "react-router-dom";
import randomcolor from "randomcolor";
import { MedicineDataInterface } from "../interfaces/AddToCartInterface";
import { useAppDispatch, useAppSelector } from "../app/store";
import { LazyLoadImage } from "react-lazy-load-image-component";
import Bottle from "../assets/images/med.png";
import "react-lazy-load-image-component/src/effects/blur.css";

const ProductCards = ({
  itemProduct,
}: {
  itemProduct: MedicineDataInterface;
}) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  const color = randomcolor({
    hue: "#00d2ff",
  });
  const handleNewCartItem = () => {
    dispatch(addToCart({ itemProduct, user }));
  };

  const handleIncreaseItem = () => {
    dispatch(addToCart({ itemProduct, user }));
  };

  const handleDecreaseItem = () => {
    dispatch(decreaseQuantity({ itemProduct, user }));
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const imgElement = e.target as HTMLImageElement;
    imgElement.src = notFound;
  };

  return (
    <>
      <div className=" w-80 rounded-lg px-5 md:px-1  ">
        <Link to={`/customer/item?itemId=${itemProduct._id}`}>
          <div
            style={{ backgroundColor: color }}
            className="flex justify-center items-center p-5 rounded-t-lg "
          >
            {itemProduct?.images && itemProduct?.images[0] ? (
              <LazyLoadImage
                src={(() => {
                  const imageUrl = itemProduct.images[0];
                  if (!imageUrl || typeof imageUrl !== "string") {
                    return DemoImage;
                  }

                  const imageName = imageUrl.includes("http")
                    ? imageUrl.split("/").pop()
                    : imageUrl;

                  return `${import.meta.env.VITE_API_BASE_URL}images/medicine/${imageName}`;
                })()}
                placeholderSrc={Bottle}
                onError={handleError}
                alt="Image Alt"
                effect="blur"
                className=" h-[180px] w-100"
              />
            ) : (
              <LazyLoadImage
                src={DemoImage}
                onError={handleError}
                alt="Image Alt"
                className=" h-[180px] w-100 cover"
              />
            )}
          </div>
        </Link>
        <div className=" bg-white px-3 py-4">
          <div className=" font-medium">{itemProduct.name}</div>
          <div className="text-gray-500 text-[12px]">
            By{" "}
            <span className=" underline">
              {itemProduct.manufacturerName?.toUpperCase()}
            </span>
          </div>
        </div>
        <AddToCartBtn
          id={itemProduct._id!}
          handleNewCartItem={handleNewCartItem}
          handleDecreaseItem={handleDecreaseItem}
          handleIncreaseItem={handleIncreaseItem}
        />
      </div>
    </>
  );
};

export default ProductCards;

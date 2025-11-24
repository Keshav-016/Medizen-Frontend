import Footer from "../../../components/Footer";
import UserAddress from "../../../components/UserAddress";
import ItemInCart from "./ItemInCart";
import { getCartItems } from "../../../features/userCartSlice";
import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import ImageModal from "../../../components/ImageModal";
import { notify } from "../../../utils/ToastNotify"
import { useAppDispatch, useAppSelector } from "../../../app/store";
import CartEmpty from "../../../components/CartEmpty";
import { CartItemInterface } from "src/interfaces/cartItemInterface";

const Cart = () => {

    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.user);
    const cartItems = useAppSelector((state) => state.userCart.userCart);
    const [files, setFiles] = useState<string[]>([]);
    const [file, setFile] = useState<File[]>([]);
    const [openModal, setOpenModal] = useState(false);
    const [modalImage, setModalImage] = useState<string>("");
    let cartArr = JSON.parse(localStorage.getItem("cartArray")!) ?? [];

    useEffect(() => {
        user.data && dispatch(getCartItems());
    }, [files]);

    let total = 0;
    cartItems?.map((item: CartItemInterface) => {
        total = total + item?.quantity! * item?.medicineId?.price!;
        total = parseFloat(total.toFixed(2));
    });

    const handlePrescriptionUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!user.data) {
            notify("You have to log in to upload prescription");
            return;
        }
        const newFiles = e.target.files ? Array.from(e.target.files) : [];
        if (files.length >= 2)
            notify('You cannot upload more then 2 prescription');
        else {
            setFiles([...files, ...newFiles.map(file => URL.createObjectURL(file))]);
            setFile([...file, ...newFiles]);
        }
    };

    const handleItemDelete = (item: string) => {
        setFiles(files.filter((ele) => ele !== item));
        setFile(file);
    };

    return (
        <>
            <div className="bg-[#EBF6F9] min-h-[calc(100vh-85px)] flex flex-col items-center justify-between">
                <div className="   grid grid-cols-12 max-w-[1200px] sm:w-[80%] w-[100%]  mx-auto py-5  justify-start justify-items-start gap-5 lg:gap-0">
                    <div className="w-[100%]  lg:col-span-8 col-span-12 lg:px-10 px-5">
                        <div className="w-[100%] bg-white rounded-lg lg:p-5 p-4">
                            <div className=" flex sm:justify-between items-start sm:flex-row flex-col">
                                {cartItems?.length ||
                                    cartArr?.length ? (
                                    <span className="lg:text-[1.6rem] md:text-[1.3rem] font-medium  mb-5">
                                        {<span> {user.data ? cartItems?.length : cartArr?.length} Total items in your cart</span>}
                                    </span>
                                ) : (
                                    <span className="  lg:text-[1.6rem] md:text-[1.3rem] font-medium font-default-font-family mb-5">
                                        Your cart feels so light!
                                    </span>
                                )}

                                <div>
                                    <label
                                        htmlFor="files"
                                        className=" bg-[#D2D8EF] py-2 px-3 font-medium  font-default-font-family hover:cursor-pointer rounded-md flex justify-center items-center"
                                    >
                                        Upload Prescription
                                    </label>
                                    <input
                                        type="file"
                                        multiple
                                        id="files"
                                        className=" hidden my-5 rounded-md p-1 text-center text-[0.7rem]"
                                        onChange={(e) => {
                                            handlePrescriptionUpload(e);
                                        }}
                                    />
                                </div>
                            </div>
                            {!cartItems?.length &&
                                !cartArr?.length
                                && !files?.length && <CartEmpty />}

                            {!user.data ?
                                <div>
                                    {cartArr.map((item: CartItemInterface, index: number) => (
                                        <ItemInCart
                                            key={index} item={item?.medicineId} qty={item?.quantity!} />
                                    ))}
                                </div>
                                : (
                                    <>
                                        <div className="lg:ps-0 ">
                                            {cartItems?.map((item: CartItemInterface) => {
                                                return (
                                                    <ItemInCart
                                                        key={item?.medicineId?._id}
                                                        item={item?.medicineId}
                                                        qty={item?.quantity!}
                                                    />
                                                );
                                            })}
                                        </div>

                                        <div className=" flex gap-8  justify-end mt-10">
                                            {files.length > 0
                                                && files?.map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className="rounded-lg bg-[#f5f5f5] w-[100px] h-[100px] relative"
                                                    >
                                                        <button
                                                            type="button"
                                                            className=" bg-[#696969] text-white p-1 rounded-[50%] absolute end-0"
                                                            onClick={() => {
                                                                handleItemDelete(item);
                                                            }}
                                                        >
                                                            <IoClose />
                                                        </button>
                                                        <img
                                                            src={item}
                                                            className=" bg-[#fefefe] rounded-lg  w-[100px] h-[100px] "
                                                            onClick={() => {
                                                                setModalImage(
                                                                    `${item}`
                                                                );
                                                                setOpenModal(
                                                                    true
                                                                );
                                                            }}
                                                        />
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </>
                                )}
                        </div>
                    </div>
                    <div className="w-[100%] lg:col-span-4 col-span-12 xl:pe-5 ">
                        <div className="w-[100%] bg-white lg:p-5 p-4 flex flex-col gap-3 rounded-lg ">
                            <UserAddress
                                files={file}
                                total={total}
                                setFiles={setFile}
                            />
                        </div>
                    </div>
                </div>
                <div className="mt-auto"> <Footer /></div>
                <ImageModal
                    open={openModal}
                    setOpen={setOpenModal}
                    image={modalImage}
                />
            </div>
        </>
    );
};

export default Cart;

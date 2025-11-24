import Footer from './Footer';
import UserOrderPreview from './UserOrderPreview';
import OuderOfferCards from './OuderOfferCards';
import { useEffect } from 'react';
import { showCurrentOrder } from '../features/userFinalOrderSlice';
import { getAllPharmacistOffer } from '../features/pharmacistOffersSlice';
import NoQuotations from './NoQuotations';
import { useAppDispatch, useAppSelector } from '../app/store';
import { QuotationInterface } from 'src/interfaces/quotationInterface';

const CurrentOrder = () => {
    const dispatch = useAppDispatch();
    const userOrder = useAppSelector((state) => state.userOrders.viewingOrder);
    const userOrderOffers = useAppSelector((state) => state.pharmacistOffers.data,);
    useEffect(() => {
        dispatch(showCurrentOrder(window.location.search.slice(4)));
        dispatch(getAllPharmacistOffer(window.location.search.slice(4)));
    }, []);

    return (
        <div className="bg-[#EBF6F9] width-full flex flex-col items-center justify-between min-h-[calc(100vh-80px)]">
            <div className=" w-[100%] grid grid-cols-12 mx-auto justify-start justify-items-start gap-5 lg:gap-0  max-w-[1200px]">
                <div className="w-[100%] lg:col-span-8 xl:col-span-8 col-span-12 ">
                    <UserOrderPreview
                        subHeading="Current Order"
                        userOrder={userOrder}
                    />
                </div>
                <div className="w-[100%] lg:col-span-4 xl:col-span-4 col-span-12  flex justify-center">
                    <div className="lg:w-[100%] w-[95%] bg-white lg:p-5 p-4 flex flex-col gap-3 rounded-lg">
                        <h1 className=" font-default-font-family text-xl ps-4">
                            Order Offers
                        </h1>
                        {userOrderOffers?.length! > 0 ? (
                            <div>
                                {userOrderOffers?.map((item: QuotationInterface) => (
                                    <OuderOfferCards
                                        key={item._id}
                                        item={item}
                                    />
                                ))}
                            </div>
                        ) : (
                            <>
                                <NoQuotations />{' '}
                                <span className=" font-default-font-family italic mx-auto">
                                    Currently no offers!🥺
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </div>
            <div>
                <Footer />
            </div>
        </div>
    );
};

export default CurrentOrder;

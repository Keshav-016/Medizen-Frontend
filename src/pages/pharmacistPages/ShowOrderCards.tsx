import { RootState, useAppSelector } from '../../app/store';
import PharmacistOrderCards from '../../components/PharmacistOrderCards';
import { QuotationInterface } from '../../interfaces/quotationInterface';

const ShowOrderCards = () => {

	const orders = useAppSelector((state: RootState) => state.orders);  
	return (
		<div className="flex flex-col max-w-[1200px] mx-auto h-[calc(100vh-280px)] overflow-y-scroll no-scrollbar lg:px-2 px-5  ">
			{ orders?.data?.count ? orders?.data?.response?.map(
				(item: QuotationInterface) =>
					<PharmacistOrderCards key={item._id} orderData={item} />
			) 
			: <div className=' bg-white text-gray-600 h-[100%] flex items-center justify-center text-[22px]'>
				{`No current orders !`}
			</div>
			}
		</div>

	);
}

export default ShowOrderCards
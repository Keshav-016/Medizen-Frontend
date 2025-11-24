import React, { useEffect, useMemo, useState } from 'react';
import './LandingPage.css';
import { motion } from 'framer-motion';
import basket from "../../../assets/landingPage/Medicines.svg";
import greenRectangle from "../../../assets/landingPage/GreenRectangle.png";
import ReturnImage from "../../../assets/landingPage/Return.svg";
import IndiaNo1 from "../../../assets/landingPage/Indias-No-1.svg";
import TenK from "../../../assets/landingPage/10k.svg";
import Eclipse from "../../../assets/landingPage/Ellipse.svg";
import Button from '../../../components/Button';
import { useNavigate } from 'react-router-dom';
import { MedicineDataInterface } from '../../../interfaces/AddToCartInterface';
import { UserApplicationClient } from '../../../config/axiosInstance';
import ROUTES from '../../../utils/routes';
import { FaMagnifyingGlass } from 'react-icons/fa6';

const HomePage: React.FC = () => {
	const navigate = useNavigate();
	const [name, setName] = useState<string>("");
	const [filteredData, setFilteredData] = useState<MedicineDataInterface[]>([]);
	const search = async (name: string) => {
		const rawData = await UserApplicationClient.get(
			`/medicines/get-all?page=${0}&searchedMedicine=${name}`
		);
		setFilteredData(rawData.data.data.medicineData);
	};

	const suggestions = useMemo(() => {
		const startsWith: MedicineDataInterface[] = [];
		const includesWord: MedicineDataInterface[] = [];
		const others: MedicineDataInterface[] = [];
		filteredData?.forEach((str) => {
			if (str.name?.toLowerCase()?.startsWith(name.toLowerCase())) {
				startsWith.push(str);
			} else if (str.name?.toLowerCase()?.includes(name.toLowerCase())) {
				includesWord.push(str);
			} else {
				others.push(str);
			}
		});
		return [...startsWith, ...includesWord, ...others];
	}, [filteredData]);

	const handleOrderByPrescription = () => {
		navigate(ROUTES.CUSTOMER.PRESCRIPTION);
	};

	useEffect(() => {
		!name ? setFilteredData([]) : search(name);
	}, [name]);

	return (
		<div className="bg-[#eaf6f9]">
			<div className='grid md:grid-cols-12 grid-rows-12 md:items-center h-[calc(100vh-85px)] max-w-[1440px] md:overflow-hidden bg-[#EAF6F9] mx-auto relative px-4 md:px-10'>
				<motion.div
					className="row-span-8 xs:row-span-7 md:row-span-12 md:col-span-6 order-2 mx-auto md:order-1 md:-mt-40"
					initial={{ opacity: 0, y: -50 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1 }}
				>
					<div className="md:text-[4.5rem] text-[3rem] font-bold tracking-normal leading-none text-[#14213d]">
						Order
						<span className="inline-block text-xs bg-red px-5 py-1 ms-1 text-white mb-auto">ONLINE</span>
						<br /> Medicines
					</div>
					<p className="text-[0.7rem] md:text-[0.80rem] text-[#555] mt-2 mb-8 max-w-[500px]">Ensuring Your Health is Just a Click Away with Swift, Safe, and Affordable Medicine Delivery, Bringing You the Best Healthcare Solutions Right to Your Doorstep, Anytime and Anywhere in India.</p>
					<div className="flex justify-start gap-2 sm:gap-8 mb-8">
						<Button
							onClick={() => navigate(ROUTES.CUSTOMER.MEDS)}
						>
							Order Manually
						</Button>
						<Button onClick={handleOrderByPrescription}>
							Order By Prescription
						</Button>
					</div>
					<div className="max-w-[600px] bg-white rounded-md relative shadow-xl">
						<FaMagnifyingGlass className="text-[1rem] absolute top-5 z-10 left-4 opacity-50" />
						<input
							className="font-default-font-family rounded-md p-4 ps-12 focus:outline-none w-[100%]"
							type="text"
							autoComplete="true"
							placeholder="Search for medicines"
							onChange={(e) => setName(e.target.value.trim())}
							value={name!}
						/>
						{(suggestions.length && name) ?
							<div className={`absolute flex flex-col p-2 rounded-md mt-3 overflow-y-scroll max-h-[12rem] bg-white no-scrollbar w-full max-w-[600px] shadow-xl`}>
								{suggestions.map((item) => (
									<div
										key={item._id}
										onClick={() =>
											navigate(`${ROUTES.CUSTOMER.ITEM}?itemId=${item._id}`)
										}
										className="font-default-font-family flex bg-white rounded-md justify-start text-[0.9rem] p-2 text-black  mt-1 hover:bg-[#f5f5f5] hover:cursor-pointer "
									>
										{item.name}
									</div>
								))}
							</div> : ""}
					</div>
				</motion.div>
				<motion.div
					className="row-span-4 xs:row-span-5 md:row-span-12 md:col-span-6 order-1 md:order-1 relative w-full z-10"
					initial={{ scale: 0 }}
					animate={{ scale: 1 }}
					transition={{ duration: 0.8 }}
				>
					<div className='w-full flex justify-center'>
						<img src={basket} alt="Medicine Basket" className="basket xs:max-w-[400px] md:max-w-[500px] xl:max-w-[600px] 2xl:max-w-[700px]" />
					</div>
					<img src={ReturnImage} alt="return image" className='hidden xl:block absolute md:left-12 md:bottom-0 w-16 lg:w-28 xl:w-32' />
					<img src={TenK} alt="10k buys" className='hidden md:block absolute right-2 md:right-4 md:-top-40 w-16 md:w-28 lg:w-36 xl:48' />
					<img src={Eclipse} alt="eclipse" className='hidden xl:block absolute left-32 top-40 -z-10' />
					<img src={Eclipse} alt="eclipse" className='hidden xl:block absolute left-32 top-28 -z-10' />
				</motion.div>
				<img src={greenRectangle} className="hidden md:block h-60 lg:h-80 absolute bottom-0 right-0 z-0" />
				<img src={IndiaNo1} alt="india's no.1" className='hidden md:block absolute right-10 md:right-28 md:bottom-20 w-16 md:w-28 lg:w-48' />
			</div>
		</div>
	);
};

export default HomePage;

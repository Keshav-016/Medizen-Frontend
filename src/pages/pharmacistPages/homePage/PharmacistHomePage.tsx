import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../../../components/Footer';
import landingImage from "../../../assets/landingPage/pharmaMain.png";
import Button from '../../../components/Button';
import ROUTES from '../../../utils/routes';
import AnimatedHeading from './AnimateHeading';
import TestimonialSection from './TestimonialSection';
import { FaArrowRight } from "react-icons/fa";

const PharmacistHomePage: React.FC = () => {
	const navigate = useNavigate();
	const handleStartSellingButton = () => {
		navigate(ROUTES.PHARMACIST.ORDERS.OFFERS);
	}

	return (
		<div className="bg-gradient-to-br from-[#EAF6F9] to-[#ffffff] flex flex-col">
			<main className="grid grid-cols-12 items-center gap-8 px-4 mt-4 md:px-6 xl:px-16 2xl:px-32">
				<div className='col-span-12 md:col-span-6 max-w-[500px] xl:max-w-[600px] mx-auto'>
					<AnimatedHeading />
					<p className="text-[0.8rem] text-[#555] mb-8">
						Expand your reach and grow your business by selling your medicines directly to customers. Join thousands of trusted pharmacists, simplify your workflow, and make quality healthcare more accessible than ever. Together, we’re revolutionizing the way people access medicine!
					</p>
					<Button style={{ maxWidth: "200px" }} onClick={handleStartSellingButton}>
						<span className='me-2'>Start Selling</span>
						<FaArrowRight />
					</Button>
				</div>
				<div className='col-span-12 md:col-span-6'>
					<img src={landingImage} alt="pharmacist landing page" className='mx-auto w-full max-w-[500px] xl:max-w-[700px]' />
				</div>
			</main>

			<TestimonialSection />
			<Footer />
		</div>
	);
};

export default PharmacistHomePage;

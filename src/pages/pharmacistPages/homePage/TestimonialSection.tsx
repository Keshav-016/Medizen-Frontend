import { useEffect, useRef } from "react";
import DoctorImage from "../../../assets/landingPage/Doctor.png";

interface TestimonialCardProps {
  name: string;
  degree: string;
  location: string;
  image: string;
  comment: string;
  testimonial: string;
}
const testimonials = [
  {
    name: "Dr. Rakesh Verma",
    degree: "M.B.B.S",
    location: "Mumbai, Maharashtra",
    image: DoctorImage,
    comment: "Just Awesome",
    testimonial:
      "Medigen has truly revolutionized the way I connect with my patients. As a pharmacist operating in Mumbai, staying ahead in service and technology is crucial. With Medigen, I was able to tap into a network of customers who need expert advice. The platform has made it easy to manage orders, interact with patients, and offer personalized care. The convenience is unmatched, and I’ve been able to grow my customer base beyond my local area. Medigen simplifies everything, and it’s an avenue for pharmacists to make a meaningful difference.",
  },
  {
    name: "Dr. Meera Shah",
    degree: "M.B.B.S",
    location: "Ahmedabad, Gujarat",
    image: DoctorImage,
    comment: "Great Platform",
    testimonial:
      "Joining Medigen has been one of the best decisions for my practice. Medigen allows me to provide tailored solutions for customers. I can manage everything from quotations to deliveries with a few clicks. I’ve gained more customers and engage more deeply with existing ones. The convenience is exceptional for both me and my patients. Medigen is the future for pharmacists looking to stay competitive and provide top-tier care.",
  },
  {
    name: "Dr. Vikram Joshi",
    degree: "M.B.B.S",
    location: "Bengaluru, Karnataka",
    image: DoctorImage,
    comment: "Very Helping",
    testimonial:
      "Medigen has been a game-changer for my pharmacy in Bengaluru. The platform allows me to streamline order management and customer engagement. My favorite feature is the ability to provide personalized quotations to customers, ensuring transparency. Medigen has significantly increased my visibility, and I now receive more orders. It gives me the tools to deliver quality care, and I can’t imagine running a pharmacy without it.",
  },
  {
    name: "Dr. Keshav Maharaj",
    degree: "M.B.B.S",
    location: "Patna, Bihar",
    image: DoctorImage,
    comment: "Nice",
    testimonial:
      "Medigen has been a game-changer for my pharmacy in Bengaluru. The platform allows me to streamline order management and customer engagement. My favorite feature is the ability to provide personalized quotations to customers, ensuring transparency. Medigen has significantly increased my visibility, and I now receive more orders. It gives me the tools to deliver quality care, and I can’t imagine running a pharmacy without it.",
  },
];
const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  location,
  image,
  testimonial,
  comment,
  degree,
}) => {
  return (
    <div className="flex-shrink-0 bg-[#EAF6F9] shadow-xl rounded-lg overflow-hidden w-full max-w-[550px] flex gap-2 p-4 hover:scale-[1.02] duration-300">
      <div className="w-1/3 flex flex-col justify-center">
        <img src={image} alt={name} className="w-full object-contain mx-auto" />
        <h3 className="font-semibold text-[10px] text-[#14213d]">{name}</h3>
        <p className="text-[#555] text-[8px]">{degree}</p>
      </div>
      <div className="w-2/3 flex flex-col">
        <div className="">
          <h3 className="text-xl font-bold text-gray-800">{comment}!!</h3>
          <p className="text-[#555] mt-2 text-[12px] inline-block">
            {testimonial.slice(0, 400)}.
          </p>
        </div>
        <div className="mt-auto flex justify-between">
          <p className="text-[#555] text-[12px]">{location}</p>
          <p className="text-end text-[12px] italic">July 24, 2000</p>
        </div>
      </div>
    </div>
  );
};

const TestimonialSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;
    const scrollStep = 1; // Amount to scroll each step
    const scrollDelay = 15; // Delay between scroll steps (in ms)

    const scrollInterval = setInterval(() => {
      if (scrollContainer?.scrollWidth! > scrollContainer?.clientWidth!) {
        scrollAmount += scrollStep;
        scrollContainer!.scrollLeft = scrollAmount;

        if (
          scrollAmount >=
          scrollContainer!.scrollWidth - scrollContainer?.clientWidth!
        ) {
          scrollAmount = 0; // Reset scroll when the end is reached
        }
      }
    }, scrollDelay);

    return () => clearInterval(scrollInterval); // Cleanup the interval on unmount
  }, []);
  return (
    <div className="py-4 px-4 md:px-6 xl:px-16 2xl:px-32 bg-white">
      <h2 className="font-semibold text-[28px] text-[#14213d] text-center my-4">
        Our Testimonials
      </h2>
      <div
        className="flex gap-10 overflow-x-scroll no-scrollbar"
        ref={scrollRef}
      >
        {testimonials.map((t, index) => (
          <TestimonialCard key={index} {...t} />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;

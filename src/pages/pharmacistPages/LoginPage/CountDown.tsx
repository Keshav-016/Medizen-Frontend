import { useState, useEffect } from 'react';
import { MdOutlineTimer } from "react-icons/md";

const CountdownTimer = ({ initialTime }: { initialTime: number }) => {
	const [time, setTime] = useState(initialTime);
	useEffect(() => {
		const interval = setInterval(() => {
			setTime((prevTime) => (prevTime >= 1000 ? prevTime - 1000 : 0));
		}, 1000);
		return () => clearInterval(interval);
	}, []);
	const minutes = Math.floor(time / 60000);
	const seconds = Math.floor((time % 60000) / 1000);
	return (
		<div className='flex justify-end items-center gap-1 text-[12px] mt-1 pr-2 text-red'>
			<MdOutlineTimer className='text-[14px]' />
			<span>0{minutes}:{seconds < 10 ? `0${seconds}` : seconds}</span>
		</div>
	);
};

export default CountdownTimer;

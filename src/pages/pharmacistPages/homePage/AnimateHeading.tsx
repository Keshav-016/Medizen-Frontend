import React, { useState, useEffect } from "react";
const repeatedWords = [["Grow", "Your", "Business"], ["Help", "More", "Patients"], ["Make", "A", "Difference"]];

const AnimatedHeading: React.FC = () => {
	const [currentWords, setCurrentWords] = useState<string[]>([]);
	const [currentIndex, setCurrentIndex] = useState<number>(0);
	const [wordIndex, setWordIndex] = useState<number>(0);
	const [isTransitioning, setIsTransitioning] = useState<boolean>(false); // To track transition

	useEffect(() => {
		const updateWords = () => {
			if (wordIndex < repeatedWords[currentIndex].length) {
				setCurrentWords((prev) => [...prev, repeatedWords[currentIndex][wordIndex]]);
				setWordIndex((prev) => prev + 1);
			} else {
				setIsTransitioning(true); //Trigger transition now
				setTimeout(() => {
					setCurrentWords([]);
					setWordIndex(0);
					setCurrentIndex((prevIndex) => (prevIndex + 1) % repeatedWords.length);
					setIsTransitioning(false);
				}, 500);
			}
		};

		if (!isTransitioning) {
			const interval = setInterval(updateWords, 400);
			return () => clearInterval(interval);
		}
	}, [wordIndex, currentIndex, isTransitioning]);

	return (
		<h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-semibold text-[#14213d] mb-4">
			Welcome to Medigen Where <br />You Can <span className={`${currentIndex === 0 ? "text-[#7678ed]" : currentIndex === 1 ? "text-[#ffba08]" : "text-[#3d5a80]"} font-bold`}>{currentWords.join(" ")}</span>
		</h2>
	);
};

export default AnimatedHeading;

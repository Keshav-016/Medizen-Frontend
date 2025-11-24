const checkFormatDate = (date1: string | Date, date2: string | Date) => {
	const d1 = new Date(date1).getDate();
	const d2 = new Date(date2).getDate();
	return d1 === d2;
};

export default checkFormatDate; 
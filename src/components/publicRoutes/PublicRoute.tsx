import { Navigate } from 'react-router-dom';
import { notify } from "../../utils/ToastNotify";

const PublicRoute = ({ Component, redirectTo }: { Component: () => JSX.Element; redirectTo: string; }) => {
	const accessToken = localStorage.getItem("token") || sessionStorage.getItem("token");
	if (accessToken) {
		notify("You are already logged in");
		return <Navigate to={redirectTo} />;
	}
	return <Component />;
};

export default PublicRoute;

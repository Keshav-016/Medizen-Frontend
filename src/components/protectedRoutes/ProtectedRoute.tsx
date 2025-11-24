import { Navigate } from 'react-router-dom';
import { notify } from "../../utils/ToastNotify";
import ROUTES from '../../utils/routes';

const ProtectedRoute = ({ Component, redirectTo }: { Component: () => JSX.Element; redirectTo?: string; }) => {
	const accessToken = sessionStorage.getItem("token") || localStorage.getItem("token");
	if (!accessToken) {
		notify("You are not logged in");
		return <Navigate to={redirectTo ?? ROUTES.BASE} />;
	}
	return <Component />;
};

export default ProtectedRoute;

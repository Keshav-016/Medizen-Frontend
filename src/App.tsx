import { Routes, Route } from "react-router-dom";
import Login from "./pages/userPages/LoginPage/Login";
import VerifyEmail from "./pages/userPages/RegistrationPages/VerifyEmail";
import IndividualProduct from "./pages/userPages/ProductPage.jsx/Product";
import Empty from "./components/Empty";
import Cart from "./pages/userPages/CartPages/Cart";
import UploadPrescription from "./pages/userPages/CartPages/UploadPrescription";
import ForgotPassword from "./pages/pharmacistPages/LoginPage/ForgotPassword";
import ProfileSettings from "./components/ProfileSettings";
import UserProfileComponent from "./components/UserProfileComponent";
import UserAddressComponent from "./components/UserAddressComponent";
import UserOrderComponent from "./components/UserOrderComponent";
import UserOrderPreview from "./components/UserOrderPreview";
import CurrentOrder from "./components/CurrentOrder";
import AddressMap from "./pages/userPages/Map.jsx/AddressMap";
import PharmaLogin from "./pages/pharmacistPages/LoginPage/PharmaLogin";
import AllMedicinesPage from "./pages/adminPages/AllMedicinesPage/AllMedicinesPage";
import AllOrderPage from "./pages/adminPages/AllOrderPage/AllOrderPage";
import CustomerListPage from "./pages/adminPages/CustomerListPage/CustomerListPage";
import ProfilePage from "./pages/adminPages/ProfilePage/ProfilePage";
import AdminProfileComponent from "./pages/adminPages/ProfilePage/components/AdminProfileComponent";
import AdminProfilePassword from "./pages/adminPages/ProfilePage/components/AdminProfilePassword";
import Admin from "./components/Admin";
import LoginPage from "./pages/adminPages/LoginPage/LoginPage";
import PharmaProfile from "./pages/pharmacistPages/ProfilePage/PharmaProfile";
import PharmaTemplate from "./components/PharmaTemplate";
import PharmacistHomePage from "./pages/pharmacistPages/homePage/PharmacistHomePage";
import PharmacistProfileComponent from "./pages/pharmacistPages/ProfilePage/component/PharmacistProfileComponent";
import Quotation from "./pages/pharmacistPages/QuotationPage/Quotation";
import PharmacistProfilePassword from "./pages/pharmacistPages/ProfilePage/component/PharmacistProfilePassword";
import PharmaSecondaryTemplate from "./components/PharmaSecondaryTemplate";
import AllPharmaciesPage from "./pages/adminPages/AllPharmacies/AllPharmaciesPage";

import AdminOrderPreview from "./pages/adminPages/AllOrderPage/components/AdminOrderPreview";
import UsersPendingOrders from "./components/UsersPendingOrders";
import RegisterPharma from "./pages/pharmacistPages/registrationPage/RegisterPharma";
import EntryPage from "./pages/EntryPage";
import PaymentSuccess from "./utils/payment/PaymentSuccess";
import PaymentFailure from "./utils/payment/PaymentFailure";
import SendLink from "./pages/pharmacistPages/LoginPage/SendLink";
import React, { lazy } from "react";
import Loader from "./components/Loader";
import ShowOrderCards from "./pages/pharmacistPages/ShowOrderCards";
import ProtectedRoute from "./components/protectedRoutes/ProtectedRoute";
import PublicRoute from "./components/publicRoutes/PublicRoute";
import ROUTES from "./utils/routes";
import ToastNotify from './utils/ToastNotify';

const HomePage = lazy(() => import("./pages/userPages/HomePages/HomePage"));
const Products = lazy(() => import("./pages/userPages/ProductPage.jsx/ProductsListPage"))

function App() {
  return (
    <>
      <ToastNotify />
      <Routes>
        <Route path={ROUTES.BASE} element={<EntryPage />}></Route>
        <Route path={ROUTES.PAYMENT_SUCCESS} element={<ProtectedRoute Component={PaymentSuccess} redirectTo={ROUTES.CUSTOMER_LOGIN} />} />
        <Route path={ROUTES.PAYMENT_FAILED} element={<ProtectedRoute Component={PaymentFailure} redirectTo={ROUTES.CUSTOMER_LOGIN} />} />
        <Route path={ROUTES.VERIFY_EMAIL} element={<VerifyEmail />} />
        <Route path={ROUTES.SEND_EMAIL} element={<SendLink />} />
        {/* Admin Routes */}
        <Route path={ROUTES.ADMIN_LOGIN} element={<PublicRoute Component={LoginPage} redirectTo={ROUTES.ADMIN.CUSTOMERS} />} />
        <Route path={ROUTES.ADMIN.BASE} element={<ProtectedRoute Component={Admin} redirectTo={ROUTES.ADMIN_LOGIN} />}>
          <Route path={ROUTES.ADMIN.PHARMACIES} element={<AllPharmaciesPage />} />
          <Route path={ROUTES.ADMIN.ORDERS} element={<AllOrderPage />} />
          <Route path={ROUTES.ADMIN.ORDER_PREVIEW} element={<AdminOrderPreview />} />
          <Route path={ROUTES.ADMIN.MEDICINES} element={<AllMedicinesPage />} />
          <Route path={ROUTES.ADMIN.CUSTOMERS} element={<CustomerListPage />} />
          <Route path={ROUTES.ADMIN.PROFILE.BASE} element={<ProfilePage />}>
            <Route path={ROUTES.ADMIN.PROFILE.EDIT} element={<AdminProfileComponent />} />
            <Route path={ROUTES.ADMIN.PROFILE.PASSWORD} element={<AdminProfilePassword />} />
          </Route>
        </Route>
        {/* Customer Routes */}
        <Route path={ROUTES.CUSTOMER_LOGIN} element={<PublicRoute Component={Login} redirectTo={ROUTES.CUSTOMER.BASE} />} />
        <Route path={ROUTES.CUSTOMER.BASE} element={<Empty />}>
          <Route path={ROUTES.CUSTOMER.BASE} element={
            <React.Suspense fallback={<Loader />}>
              <HomePage />
            </React.Suspense>
          } />
          <Route path={ROUTES.CUSTOMER.MEDS} element={
            <React.Suspense fallback={<Loader />}>
              <Products />
            </React.Suspense>
          } />
          <Route path={ROUTES.CUSTOMER.ITEM} element={<IndividualProduct />} />
          <Route path={ROUTES.CUSTOMER.CART} element={<Cart />} />
          <Route path={ROUTES.CUSTOMER.PRESCRIPTION} element={<ProtectedRoute Component={UploadPrescription} redirectTo={ROUTES.CUSTOMER_LOGIN} />} />
          <Route path={ROUTES.CUSTOMER.ADDRESS_MAP} element={<ProtectedRoute Component={AddressMap} redirectTo={ROUTES.CUSTOMER_LOGIN} />} />
          <Route path={ROUTES.CUSTOMER.PROFILE.BASE} element={<ProtectedRoute Component={ProfileSettings} redirectTo={ROUTES.CUSTOMER.BASE} />}>
            <Route path={ROUTES.CUSTOMER.PROFILE.PROFILE_COMPONENT} element={<UserProfileComponent />} />
            <Route path={ROUTES.CUSTOMER.PROFILE.ADDRESS} element={<UserAddressComponent />} />
            <Route path={ROUTES.CUSTOMER.PROFILE.ORDER} element={<UserOrderComponent />} />
            <Route path={ROUTES.CUSTOMER.PROFILE.ORDER_PREVIEW} element={<UserOrderPreview subHeading="My order" />} />
            <Route path={ROUTES.CUSTOMER.PROFILE.VIEW_ORDER} element={<UsersPendingOrders />} />
            <Route path={ROUTES.CUSTOMER.PROFILE.CURRENT_ORDER} element={<CurrentOrder />} />
          </Route>
        </Route>
        {/* Pharmacist Routes */}
        <Route path={ROUTES.PHARMACIST_REGISTER} element={<PublicRoute Component={RegisterPharma} redirectTo={ROUTES.PHARMACIST.BASE} />} />
        <Route path={ROUTES.PHARMACIST_LOGIN} element={<PublicRoute Component={PharmaLogin} redirectTo={ROUTES.PHARMACIST.BASE} />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<PublicRoute Component={ForgotPassword} redirectTo={ROUTES.PHARMACIST.BASE} />} />
        <Route path={ROUTES.PHARMACIST.BASE} element={<PharmaTemplate />}>
          <Route path={ROUTES.PHARMACIST.BASE} element={<PharmacistHomePage />} />
          <Route path={ROUTES.PHARMACIST.ORDERS.BASE} element={<ProtectedRoute Component={PharmaSecondaryTemplate} redirectTo={ROUTES.PHARMACIST_LOGIN} />}>
            <Route path={ROUTES.PHARMACIST.ORDERS.NEW_OFFERS} element={<Quotation />} />
            <Route path={ROUTES.PHARMACIST.ORDERS.OFFERS} element={<ShowOrderCards />} />
          </Route>
          <Route path={ROUTES.PHARMACIST.PROFILE.BASE} element={<ProtectedRoute Component={PharmaProfile} redirectTo={ROUTES.PHARMACIST_LOGIN} />}>
            <Route path={ROUTES.PHARMACIST.PROFILE.PROFILE_COMPONENT} element={<PharmacistProfileComponent />} />
            <Route path={ROUTES.PHARMACIST.PROFILE.CHANGE_PASSWORD} element={<PharmacistProfilePassword />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;

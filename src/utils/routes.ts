const ROUTES = {
	BASE: "/",

	ADMIN_LOGIN: "/admin-login",
	ADMIN: {
		BASE: "/admin",
		PHARMACIES: "/admin/all-pharmacies",
		ORDERS: "/admin/all-order",
		ORDER_PREVIEW: "/admin/admin-preview",
		MEDICINES: "/admin/all-medicines",
		CUSTOMERS: "/admin/customer-list",
		PROFILE: {
			BASE: "/admin/admin-profile",
			EDIT: "/admin/admin-profile/edit",
			PASSWORD: "/admin/admin-profile/password"
		}
	},

	PAYMENT_SUCCESS: "/payment-success",
	PAYMENT_FAILED: "/payment-failed",
	VERIFY_EMAIL: "/verify-email",
	CUSTOMER_LOGIN: "/login",
	SEND_EMAIL: "/send-email",
	FORGOT_PASSWORD: "/password",
	CUSTOMER: {
		BASE: "/customer",
		MEDS: "/customer/meds",
		ITEM: "/customer/item",
		CART: "/customer/cart",
		PRESCRIPTION: "/customer/prescription",
		ADDRESS_MAP: "/customer/user-address",
		PROFILE: {
			BASE: "/customer/user-profile",
			PROFILE_COMPONENT: "/customer/user-profile",
			ADDRESS: "/customer/user-profile/address",
			ORDER: "/customer/user-profile/order",
			ORDER_PREVIEW: "/customer/user-profile/order-preview",
			VIEW_ORDER: "/customer/user-profile/view-order",
			CURRENT_ORDER: "/customer/user-profile/current-order",
		}
	},

	PHARMACIST_REGISTER: "/pharma-register",
	PHARMACIST_LOGIN: "/pharma-login",
	PHARMACIST: {
		BASE: "/pharmacist",
		ORDERS: {
			BASE: "/pharmacist/orders",
			NEW_OFFERS: "/pharmacist/orders/new-offers",
			OFFERS: "/pharmacist/orders/offers"
		},
		PROFILE: {
			BASE: "/pharmacist/profile",
			PROFILE_COMPONENT: "/pharmacist/profile",
			CHANGE_PASSWORD: "/pharmacist/profile/change-password"
		}
	}
}

export default ROUTES;

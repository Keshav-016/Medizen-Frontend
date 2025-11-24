import { useAppDispatch, useAppSelector } from "../app/store";
import { fetchFinalOrders, upateOrderFilter } from "../features/orderSlice";
import { DownOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Button, Dropdown } from "antd";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { DateRange, RangeKeyDict } from "react-date-range";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DateRangeFilters, PharmacistOrderTabs } from "../enum/orderStatus";
import ROUTES from "../utils/routes";

function PharmacistSubNav() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const numberOffers = useAppSelector((state) => state?.quotations?.data?.length || 0);
  const orderViewFilter = useAppSelector((state) => state?.orders?.filterOrderBy);
  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const navItems = Object.values(PharmacistOrderTabs);
  const [show, setShow] = useState<boolean>(false);
  const [showDateStatus, setShowDateStatus] = useState<string>("Today");
  const [width, setWidth] = useState(window.innerWidth);

  const dateRangeItems: MenuProps["items"] = [
    { label: DateRangeFilters.TODAY, key: DateRangeFilters.TODAY },
    { label: DateRangeFilters.TOMORROW, key: DateRangeFilters.TOMORROW },
    { label: DateRangeFilters.ALL_ORDERS, key: DateRangeFilters.ALL_ORDERS },
    { label: DateRangeFilters.DATE_RANGE, key: DateRangeFilters.DATE_RANGE },
  ];

  const navItemsMenu: MenuProps["items"] = navItems.map((item) => ({
    label: item,
    key: item,
    onClick: () => handleTabChange(item),
  }));

  useEffect(() => {
    const handleWindowResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowResize);
    return () => window.removeEventListener("resize", handleWindowResize);
  }, []);

  useEffect(() => {
    const data = {
      startDate: orderViewFilter?.dateRange?.startDate,
      endDate: orderViewFilter?.dateRange?.endDate,
      status: orderViewFilter.orderViewFilter,
    };
    dispatch(fetchFinalOrders(data));
    setState([{ startDate: data.startDate, endDate: data.endDate, key: "selection" }]);
  }, [orderViewFilter.orderViewFilter]);

  const handleSliceDateRange = (start: Date | string, end: Date | string, status: string) => {
    dispatch(upateOrderFilter({ dateRange: { startDate: start, endDate: end } }));
    handleApiCall(start, end, status);
  };

  const handleApiCall = (start: Date | string, end: Date | string, status: string) => {
    let data = {
      startDate: start,
      endDate: end,
      status: orderViewFilter.orderViewFilter,
    };
    if (status === DateRangeFilters.DATE_RANGE) {
      dispatch(upateOrderFilter({ dateRange: { startDate: start, endDate: end } }));
      data = {
        startDate: state[0].startDate,
        endDate: state[0].endDate,
        status: orderViewFilter.orderViewFilter,
      };
    }
    dispatch(fetchFinalOrders(data));
    setShow(false);
  };

  const handleTabChange = (item: PharmacistOrderTabs | string) => {
    dispatch(upateOrderFilter({ orderViewFilter: item }));
    const data = {
      startDate: state[0]?.startDate,
      endDate: state[0]?.endDate,
      status: item,
    };
    dispatch(fetchFinalOrders(data));
    item === PharmacistOrderTabs.NEW
      ? navigate(ROUTES.PHARMACIST.ORDERS.NEW_OFFERS)
      : navigate(ROUTES.PHARMACIST.ORDERS.OFFERS);
  };

  const handleMenuClick: MenuProps["onClick"] = (e) => {
    setShowDateStatus(e.key);
    switch (e.key) {
      case DateRangeFilters.TODAY:
        handleSliceDateRange(new Date(), new Date(), DateRangeFilters.TODAY);
        break;
      case DateRangeFilters.TOMORROW:
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        handleSliceDateRange(tomorrow, tomorrow, DateRangeFilters.TOMORROW);
        break;
      case DateRangeFilters.ALL_ORDERS:
        handleSliceDateRange("all", "all", DateRangeFilters.ALL_ORDERS);
        break;
      case DateRangeFilters.DATE_RANGE:
        setShow(true);
        break;
    }
  };

  const handleNavMenuClick: MenuProps["onClick"] = (e) => {
    handleTabChange(e.key)
  }

  const dateRangeMenuProps: MenuProps = {
    items: dateRangeItems,
    onClick: handleMenuClick,
  };

  const navMenuProps: MenuProps = {
    items: navItemsMenu,
    onClick: handleNavMenuClick
  };

  const handleDateRange = (item: RangeKeyDict) => {
    const { startDate = new Date(), endDate = new Date(), key = "selection" } = item.selection;
    setState([{ startDate, endDate, key }]);
  };

  const updateDateRange = () => {
    handleApiCall(orderViewFilter?.dateRange?.startDate, orderViewFilter?.dateRange?.endDate, DateRangeFilters.DATE_RANGE);
  };

  return (
    <div className="w-[100%] mt-4 mb-5">
      <div className="flex justify-end  lg:justify-between items-center gap-3 max-w-[1200px] lg:px-2 px-5 mx-auto">
        {width > 1024 ? (
          <div className="flex gap-2">
            {navItems.map((item, index) => (
              <button
                key={index}
                className={`min-w-[8rem] border border-[#1444EF] lg:rounded-md rounded-sm py-2 xl:py-3 text-[0.8rem] ${item === orderViewFilter.orderViewFilter ? "bg-[#1444EF] text-white" : "text-[#1444EF]"
                  }`}
                onClick={() => handleTabChange(item)}
              >
                {item}
                {item === PharmacistOrderTabs.NEW && (
                  <span className="text-white inline-block flex-col w-[25px] h-[25px] justify-center items-center mx-2 p-1 bg-red rounded-full">
                    {numberOffers}
                  </span>
                )}
              </button>
            ))}
          </div>
        ) : (
          <Dropdown
            className=" bg-transparent border border-[#1444EF] text-[#1444ef]  py-5 xl:py-6 rounded-md text-[0.8rem]"
            menu={navMenuProps}>
            <Button>
              {orderViewFilter.orderViewFilter}  <DownOutlined />
            </Button>
          </Dropdown>
        )}
        <div className="relative">
          {window.location.pathname !== "/pharmacist/orders/new-offers" && (
            <Dropdown
              className="w-[100%] bg-transparent border border-[#1444EF] text-[#1444ef] py-5 xl:py-6 rounded-md text-[0.8rem]"
              menu={dateRangeMenuProps}>
              <Button>
                {showDateStatus} <DownOutlined />
              </Button>
            </Dropdown>
          )}
          {show && (
            <div className="absolute right-0 top-14 bg-gray-200 p-2">
              <DateRange
                editableDateInputs={true}
                onChange={(item) => handleDateRange(item)}
                moveRangeOnFirstSelection={true}
                ranges={state}
                className="bg-gray-200"
              />
              <div className="flex p-2 gap-2 justify-end w-[100%]">
                <button
                  className="bg-[#3D91FF] text-white rounded-md px-2 py-1 text-[14px] font-semibold"
                  onClick={() => setShow(false)}
                >
                  close
                </button>
                <button
                  className="bg-[#3D91FF] text-white rounded-md px-2 py-1 text-[14px] font-semibold"
                  onClick={() => updateDateRange()}
                >
                  ok
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default PharmacistSubNav;
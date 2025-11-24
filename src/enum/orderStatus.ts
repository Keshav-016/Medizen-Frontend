export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  DELIVERED = "delivered",
}

export enum PharmacistOrderTabs {
  ALL = 'All',
  NEW = 'New Offers',
  DELIVERED = 'Delivered',
  UNDELIVERED = 'Undelivered'
}

export enum DateRangeFilters {
  TODAY = 'Today',
  TOMORROW = 'Tomorrow',
  ALL_ORDERS = 'All Orders',
  DATE_RANGE = 'Date Range'
}
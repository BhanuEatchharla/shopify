import { createSlice } from "@reduxjs/toolkit";
import { initialOrders } from "@/data/orders";
const orderSlice = createSlice({
  name: "orders",
  initialState: { items: initialOrders },
  reducers: {
    createOrder(state, action) { state.items.unshift(action.payload); },
    updateOrderStatus(state, action) {
      const order = state.items.find((item) => item.id === action.payload.id);
      if (order) { order.status = action.payload.status; order.tracking = [...(order.tracking || []), action.payload.status]; }
    },
    cancelOrder(state, action) {
      const order = state.items.find((item) => item.id === action.payload);
      if (order && ["Order Placed", "Processing"].includes(order.status)) order.status = "Cancelled";
    }
  }
});
export const { createOrder, updateOrderStatus, cancelOrder } = orderSlice.actions;
export default orderSlice.reducer;

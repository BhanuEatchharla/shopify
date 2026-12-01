import { createSlice, nanoid } from "@reduxjs/toolkit";
const notificationSlice = createSlice({
  name: "notifications",
  initialState: { items: [] },
  reducers: {
    rehydrate(state, action) { return action.payload || state; },
    addNotification: { reducer(state, action) { state.items.unshift(action.payload); }, prepare(message, type = "info") { return { payload: { id: nanoid(), message, type, read: false, createdAt: new Date().toISOString() } }; } },
    markRead(state, action) { const item = state.items.find((entry) => entry.id === action.payload); if (item) item.read = true; },
    markAllRead(state) { state.items.forEach((item) => { item.read = true; }); },
    clearNotifications(state) { state.items = []; }
  }
});
export const { addNotification, markRead, markAllRead, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;

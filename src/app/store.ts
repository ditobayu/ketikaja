import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/store/authSlice";
import documentsReducer from "../features/document/store/documentsSlice";

const dummyReducer = (state = {}) => state;

export const store = configureStore({
  reducer: {
    app: dummyReducer,
    auth: authReducer, // 👈 WAJIB ADA
    documents: documentsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

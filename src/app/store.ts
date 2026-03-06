import { configureStore } from "@reduxjs/toolkit";
// ...existing code...
import documentsReducer from "../features/document/store/documentsSlice";

const dummyReducer = (state = {}) => state;

export const store = configureStore({
  reducer: {
    app: dummyReducer,
    // ...existing code...
    documents: documentsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchMyDocuments } from "../api/documents.api";
import type { Document } from "../types/document.types";
import type { RootState } from "../../../app/store";
// import { RootState } from '@/app/store'

interface DocumentsState {
  items: Document[];
  loading: boolean;
  error?: string;
}

const initialState: DocumentsState = {
  items: [],
  loading: false,
};

export const getMyDocuments = createAsyncThunk<
  Document[],
  void,
  { state: RootState }
>("documents/getMyDocuments", async (_, { getState }) => {
  const token = getState().auth.token;
  if (!token) throw new Error("No token");

  return fetchMyDocuments(token);
});

const documentsSlice = createSlice({
  name: "documents",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMyDocuments.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyDocuments.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getMyDocuments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default documentsSlice.reducer;

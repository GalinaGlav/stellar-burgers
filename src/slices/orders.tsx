import { getFeedsApi } from '@api';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TOrder, TOrdersData } from '@utils-types';

export type InitialStateFeeds = {
  orders: Array<TOrder>;
  total: number;
  totalToday: number;
  isLoading: boolean;
  error: string | undefined;
};

const initialState: InitialStateFeeds = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: ''
};

export const fetchDataOrdersAll = createAsyncThunk<TOrdersData>(
  'feeds/fetch',
  async () => {
    const response = await getFeedsApi();
    return {
      orders: response.orders,
      total: response.total,
      totalToday: response.totalToday
    };
  }
);

const feedsSlice = createSlice({
  name: 'feeds',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDataOrdersAll.pending, (state) => {
        state.isLoading = true;
        state.error = '';
      })
      .addCase(fetchDataOrdersAll.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Что-то сломалось';
      })
      .addCase(
        fetchDataOrdersAll.fulfilled,
        (state, action: PayloadAction<TOrdersData>) => {
          state.isLoading = false;
          state.orders = action.payload.orders;
          state.total = action.payload.total;
          state.totalToday = action.payload.totalToday;
        }
      );
  }
});

export default feedsSlice.reducer;

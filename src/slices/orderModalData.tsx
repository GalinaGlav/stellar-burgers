import { orderBurgerApi } from '@api';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';

export const orderBurger = createAsyncThunk(
  'user/order',
  async (data: string[]) => {
    const response = await orderBurgerApi(data);
    return response;
  }
);

type InitialStateOrder = {
  data: {
    order: TOrder | null;
    name: string;
  };

  loading: boolean;
  error: string | null;
};

const initialState: InitialStateOrder = {
  data: {
    order: null,
    name: ''
  },
  loading: false,
  error: null
};

export const orderUser = createSlice({
  name: 'orderUser',
  initialState,
  reducers: {
    clearOrder: (state) => {
      state.data = {
        order: null,
        name: ''
      };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(orderBurger.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(orderBurger.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось оформить заказ';
      })
      .addCase(
        orderBurger.fulfilled,
        (
          state,
          action: PayloadAction<{
            order: TOrder;
            name: string;
          }>
        ) => {
          state.loading = false;
          state.data = action.payload;
        }
      );
  }
});
export const { clearOrder } = orderUser.actions;
export default orderUser.reducer;

import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TIngredient } from '../../utils/types';
import { getIngredientsApi } from '@api';

export type InitialStateIngridients = {
  ingridients: Array<TIngredient>;
  isLoading: boolean;
  error: string | undefined;
};

const initialState: InitialStateIngridients = {
  ingridients: [],
  isLoading: false,
  error: ''
};

export const fetchDataIngridients = createAsyncThunk<TIngredient[]>(
  'ingridients/fetch',
  async () => {
    const response = await getIngredientsApi();
    return response;
  }
);

const ingridientsSlice = createSlice({
  name: 'burgerIngridients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDataIngridients.pending, (state) => {
        state.isLoading = true;
        state.error = '';
      })
      .addCase(fetchDataIngridients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Что-то сломалось';
      })
      .addCase(
        fetchDataIngridients.fulfilled,
        (state, action: PayloadAction<TIngredient[]>) => {
          state.isLoading = false;
          state.ingridients = action.payload;
        }
      );
  }
});

export default ingridientsSlice.reducer;

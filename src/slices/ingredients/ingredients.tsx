import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TIngredient } from '../../utils/types';
import { getIngredientsApi } from '@api';

export type InitialStateIngredients = {
  ingredients: Array<TIngredient>;
  isLoading: boolean;
  error: string | undefined;
};

const initialState: InitialStateIngredients = {
  ingredients: [],
  isLoading: false,
  error: ''
};

export const fetchDataIngredients = createAsyncThunk<TIngredient[]>(
  'ingredients/fetch',
  async () => {
    const response = await getIngredientsApi();
    return response;
  }
);

const ingredientsSlice = createSlice({
  name: 'burgerIngredients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDataIngredients.pending, (state) => {
        state.isLoading = true;
        state.error = '';
      })
      .addCase(fetchDataIngredients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Что-то сломалось';
      })
      .addCase(
        fetchDataIngredients.fulfilled,
        (state, action: PayloadAction<TIngredient[]>) => {
          state.isLoading = false;
          state.ingredients = action.payload;
        }
      );
  }
});

export default ingredientsSlice.reducer;

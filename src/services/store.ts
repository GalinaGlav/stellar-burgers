import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';
import ingridientsReducer from '../slices/ingredients/ingredients';
import feedsReducer from '../slices/orders';
import burgerConstructorReducer from '../slices/burgerConstructor/burgerConstructor';
import userReducer from '../slices/user/user';
import orderUserReducer from '../slices/orderModalData';

export const rootReducer = combineReducers({
  ingridients: ingridientsReducer,
  feeds: feedsReducer,
  burgerConstructor: burgerConstructorReducer,
  user: userReducer,
  orderUser: orderUserReducer
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

export type RootState = ReturnType<typeof rootReducer>;

export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;

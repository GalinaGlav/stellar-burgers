import {
  getOrdersApi,
  getUserApi,
  loginUserApi,
  logoutApi,
  registerUserApi,
  TLoginData,
  TRegisterData,
  updateUserApi
} from '@api';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TOrder, TUser } from '@utils-types';
import { deleteCookie, setCookie } from '../../utils/cookie';

type TUserState = {
  data: TUser;
  accessToken?: string;
  error: string | null;
  loading: boolean;
  isAuth: boolean;
  orders?: TOrder[];
};

const initialState: TUserState = {
  data: {
    email: '',
    name: ''
  },
  accessToken: '',
  error: '',
  loading: false,
  isAuth: false
};

export const ordersUser = createAsyncThunk('user/orders', async () => {
  const response = await getOrdersApi();
  return response;
});

export const registerUser = createAsyncThunk(
  'user/registerUser',
  async (data: TRegisterData) => {
    const response = await registerUserApi(data);
    localStorage.setItem('refreshToken', response.refreshToken);
    setCookie('accessToken', response.accessToken);
    return {
      user: response.user,
      accessToken: response.accessToken
    };
  }
);

export const getUser = createAsyncThunk('user/getUser', async () => {
  const response = await getUserApi();
  return response;
});

export const logoutUser = createAsyncThunk('user/logout', async () => {
  const response = await logoutApi();
  deleteCookie('accessToken');
  localStorage.removeItem('refreshToken');
  return response;
});
export const updateUser = createAsyncThunk(
  'user/update',
  async (data: Partial<TRegisterData>) => {
    const response = await updateUserApi(data);
    return response;
  }
);

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async (data: TLoginData) => {
    const response = await loginUserApi(data);
    setCookie('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    return {
      user: response.user,
      accessToken: response.accessToken
    };
  }
);

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось войти';
      })
      .addCase(
        loginUser.fulfilled,
        (
          state,
          action: PayloadAction<{
            user: TUser;
            accessToken: string;
          }>
        ) => {
          state.loading = false;
          state.data = action.payload.user;
          state.accessToken = action.payload.accessToken;
          state.isAuth = true;
        }
      )

      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось войти';
      })
      .addCase(
        registerUser.fulfilled,
        (
          state,
          action: PayloadAction<{
            user: TUser;
            accessToken: string;
          }>
        ) => {
          state.loading = false;
          state.data = action.payload.user;
          state.accessToken = action.payload.accessToken;
          state.isAuth = true;
        }
      )

      .addCase(getUser.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось войти';
      })
      .addCase(
        getUser.fulfilled,
        (
          state,
          action: PayloadAction<{
            user: TUser;
          }>
        ) => {
          state.loading = false;
          state.data = action.payload.user;
          state.isAuth = true;
        }
      )

      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось войти';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.data = {
          email: '',
          name: ''
        };
        state.isAuth = false;
        state.accessToken = '';
        state.loading = false;
      })

      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось войти';
      })
      .addCase(
        updateUser.fulfilled,
        (
          state,
          action: PayloadAction<{
            user: TUser;
          }>
        ) => {
          state.data = action.payload.user;
          state.isAuth = true;
          state.loading = false;
        }
      )

      .addCase(ordersUser.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(ordersUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Не удалось войти';
      })
      .addCase(
        ordersUser.fulfilled,
        (state, action: PayloadAction<Array<TOrder>>) => {
          state.loading = false;
          state.orders = action.payload;
        }
      );
  }
});

export const { setToken } = userSlice.actions;
export default userSlice.reducer;

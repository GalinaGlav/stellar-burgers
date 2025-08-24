import { expect, test, describe } from '@jest/globals';
import userReducer, { registerUser } from './user';
import { configureStore } from '@reduxjs/toolkit';
import * as api from '@api';

const fakeUser = {
  email: 'ts@gmail.com',
  name: 'Vlad'
};

const fakeResponse = {
  refreshToken: 'refreshToken',
  accessToken: 'accessToken',
  user: fakeUser,
  success: true
};

describe('проверка редьюсера пользователя', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test('загрузка', async () => {
    jest.spyOn(api, 'registerUserApi').mockResolvedValueOnce(fakeResponse);

    const store = configureStore({
      reducer: {
        user: userReducer
      }
    });

    expect(store.getState().user.loading).toBeFalsy();
    const promise = store.dispatch(
      registerUser({ ...fakeUser, password: 'ifoiwfwe32' })
    );
    expect(store.getState().user.loading).toBeTruthy();
    await promise;
    expect(store.getState().user.loading).toBeFalsy();
  });

  test('запись данных в стор', async () => {
    jest.spyOn(api, 'registerUserApi').mockResolvedValueOnce(fakeResponse);

    const store = configureStore({
      reducer: {
        user: userReducer
      }
    });

    expect(store.getState().user.loading).toBeFalsy();
    expect(store.getState().user.data).toEqual({
      email: '',
      name: ''
    });
    const promise = store.dispatch(
      registerUser({ ...fakeUser, password: 'ifoiwfwe32' })
    );
    expect(store.getState().user.loading).toBeTruthy();
    await promise;
    expect(store.getState().user.loading).toBeFalsy();
    expect(store.getState().user.data).toEqual(fakeUser);
    expect(localStorage.getItem('refreshToken')).toBe('refreshToken');
  });

  test('запись ошибки в стор', async () => {
    jest
      .spyOn(api, 'registerUserApi')
      .mockResolvedValueOnce(Promise.reject('error'));

    const store = configureStore({
      reducer: {
        user: userReducer
      }
    });

    expect(store.getState().user.loading).toBeFalsy();
    expect(store.getState().user.error).toBe('');
    const promise = store.dispatch(
      registerUser({ ...fakeUser, password: 'ifoiwfwe32' })
    );
    expect(store.getState().user.loading).toBeTruthy();
    await promise;
    expect(store.getState().user.loading).toBeFalsy();
    expect(store.getState().user.error).toBe('error');
  });
});

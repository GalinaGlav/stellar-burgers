import { expect, test, describe } from '@jest/globals';
import { rootReducer } from './store';

describe('Проверка инициализации редюсера', () => {
  test('редюсер', () => {
    const initialState = {
      ingredients: {
        ingredients: [],
        isLoading: false,
        error: ''
      },
      feeds: {
        orders: [],
        total: 0,
        totalToday: 0,
        isLoading: false,
        error: ''
      },
      burgerConstructor: {
        bun: null,
        ingredients: []
      },
      user: {
        data: {
          email: '',
          name: ''
        },
        accessToken: '',
        error: '',
        loading: false,
        isAuth: false
      },
      orderUser: {
        data: {
          order: null,
          name: ''
        },
        loading: false,
        error: null
      }
    };

    const newState = rootReducer(undefined, { type: '@@INIT' });

    expect(newState).toEqual(initialState);
  });
});

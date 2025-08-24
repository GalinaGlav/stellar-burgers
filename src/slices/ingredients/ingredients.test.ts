import { expect, test, describe } from '@jest/globals';
import { fetchDataIngridients } from './ingredients';
import ingredientsReducer from './ingredients';
import { configureStore } from '@reduxjs/toolkit';
import * as api from '@api';

const ingredients = [
  {
    _id: '643d69a5c3f7b9001cfa0941',
    name: 'Биокотлета из марсианской Магнолии',
    type: 'main',
    proteins: 420,
    fat: 142,
    carbohydrates: 242,
    calories: 4242,
    price: 424,
    image: 'https://code.s3.yandex.net/react/code/meat-01.png',
    image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png'
  },
  {
    _id: '643d69a5c3f7b9001cfa093f',
    name: 'Мясо бессмертных моллюсков Protostomia',
    type: 'main',
    proteins: 433,
    fat: 244,
    carbohydrates: 33,
    calories: 420,
    price: 1337,
    image: 'https://code.s3.yandex.net/react/code/meat-02.png',
    image_mobile: 'https://code.s3.yandex.net/react/code/meat-02-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/meat-02-large.png'
  },
  {
    _id: '643d69a5c3f7b9001cfa0946',
    name: 'Хрустящие минеральные кольца',
    type: 'main',
    proteins: 808,
    fat: 689,
    carbohydrates: 609,
    calories: 986,
    price: 300,
    image: 'https://code.s3.yandex.net/react/code/mineral_rings.png',
    image_mobile:
      'https://code.s3.yandex.net/react/code/mineral_rings-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/mineral_rings-large.png'
  }
];

describe('проверка редьюсера ингридиента', () => {
  test('загрузка', async () => {
    jest.spyOn(api, 'getIngredientsApi').mockResolvedValueOnce(ingredients);

    const store = configureStore({
      reducer: {
        ingredients: ingredientsReducer
      }
    });

    expect(store.getState().ingredients.isLoading).toBeFalsy();

    const promise = store.dispatch(fetchDataIngridients());

    expect(store.getState().ingredients.isLoading).toBeTruthy();

    await promise;

    expect(store.getState().ingredients.isLoading).toBeFalsy();
  });

  test('сохранение данных в стор', async () => {
    jest.spyOn(api, 'getIngredientsApi').mockResolvedValueOnce(ingredients);

    const store = configureStore({
      reducer: {
        ingredients: ingredientsReducer
      }
    });

    expect(store.getState().ingredients.isLoading).toBeFalsy();

    const promise = store.dispatch(fetchDataIngridients());

    expect(store.getState().ingredients.isLoading).toBeTruthy();

    await promise;

    expect(store.getState().ingredients.isLoading).toBeFalsy();
    expect(store.getState().ingredients.ingridients).toEqual(ingredients);
  });

  test('запись ошибки в стор', async () => {
    jest
      .spyOn(api, 'getIngredientsApi')
      .mockResolvedValueOnce(Promise.reject('my error'));

    const store = configureStore({
      reducer: {
        ingredients: ingredientsReducer
      }
    });

    expect(store.getState().ingredients.isLoading).toBeFalsy();
    expect(store.getState().ingredients.error).toBe('');

    const promise = store.dispatch(fetchDataIngridients());

    expect(store.getState().ingredients.isLoading).toBeTruthy();

    await promise;

    expect(store.getState().ingredients.isLoading).toBeFalsy();
    expect(store.getState().ingredients.error).toBe('my error');
  });
});

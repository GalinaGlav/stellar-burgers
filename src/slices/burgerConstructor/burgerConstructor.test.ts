import { expect, test, describe } from '@jest/globals';
import burgerConstructorReducer, {
  addIngredient,
  moveIngridient,
  removeIngredient
} from '../../slices/burgerConstructor/burgerConstructor';

const ingredients = [
  {
    _id: '643d69a5c3f7b9001cfa0941',
    name: 'Биокотлета из марсианской Магнолии',
    type: 'main',
    proteins: 420,
    fat: 142,
    id: '1',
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
    id: '2',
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
    id: '3',
    carbohydrates: 609,
    calories: 986,
    price: 300,
    image: 'https://code.s3.yandex.net/react/code/mineral_rings.png',
    image_mobile:
      'https://code.s3.yandex.net/react/code/mineral_rings-mobile.png',
    image_large: 'https://code.s3.yandex.net/react/code/mineral_rings-large.png'
  }
];

describe('Проверка редюсеров бургер конструктора', () => {
  test('добавление ингридиентов', () => {
    const initialState = {
      bun: null,
      ingredients: []
    };

    const newState = burgerConstructorReducer(
      initialState,
      addIngredient(ingredients[0])
    );

    expect(newState).toEqual({
      ...initialState,
      ingredients: [ingredients[0]]
    });
  });

  test('удаление ингридиентов', () => {
    const initialState = {
      bun: null,
      ingredients: [ingredients[0]]
    };

    const newState = burgerConstructorReducer(
      initialState,
      removeIngredient('1')
    );

    expect(newState).toEqual({ ...initialState, ingredients: [] });
  });

  test('перемещение ингридиентов', () => {
    const initialState = {
      bun: null,
      ingredients: [ingredients[0], ingredients[1], ingredients[2]]
    };

    const newState = burgerConstructorReducer(
      initialState,
      moveIngridient({ from: 0, to: 2 })
    );

    expect(newState).toEqual({
      bun: null,
      ingredients: [ingredients[1], ingredients[2], ingredients[0]]
    });
  });
});

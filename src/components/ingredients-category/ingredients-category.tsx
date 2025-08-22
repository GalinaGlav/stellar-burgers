import { forwardRef, useMemo } from 'react';
import { TIngredientsCategoryProps } from './type';
import { TIngredient } from '@utils-types';
import { IngredientsCategoryUI } from '../ui/ingredients-category';
import { useSelector } from '../../services/store';

export const IngredientsCategory = forwardRef<
  HTMLUListElement,
  TIngredientsCategoryProps
>(({ title, titleRef, ingredients }, ref) => {
  const bun = useSelector((state) => state.burgerConstructor.bun);
  const listIngredientsConstructor = useSelector(
    (state) => state.burgerConstructor.ingredients
  );
  const burgerConstructor = {
    bun,
    listIngredientsConstructor
  };

  const ingredientsCounters = useMemo(() => {
    const { bun, listIngredientsConstructor } = burgerConstructor;
    const counters: { [key: string]: number } = {};
    listIngredientsConstructor.forEach((ingredient: TIngredient) => {
      if (!counters[ingredient._id]) counters[ingredient._id] = 0;
      counters[ingredient._id]++;
    });
    if (bun) counters[bun._id] = 2;
    return counters;
  }, [burgerConstructor]);

  return (
    <IngredientsCategoryUI
      title={title}
      titleRef={titleRef}
      ingredients={ingredients}
      ingredientsCounters={ingredientsCounters}
      ref={ref}
    />
  );
});

import { FC, useMemo } from 'react';
import { TIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useSelector, useDispatch } from '../../services/store';
import { Navigate, useNavigate } from 'react-router-dom';
import { clearOrder, orderBurger } from '../../slices/orderModalData';
import { clearConstructor } from '../../slices/burgerConstructor/burgerConstructor';
import { ordersUser } from '../../slices/user/user';

export const BurgerConstructor: FC = () => {
  const { bun, ingredients } = useSelector((state) => state.burgerConstructor);
  const { isAuth } = useSelector((state) => state.user);
  const { data, loading } = useSelector((state) => state.orderUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const constructorItems = { bun, ingredients };

  const orderRequest = loading;

  const orderModalData = data.order;

  const isOrderDisabled =
    !constructorItems.bun || constructorItems.ingredients.length === 0;

  const onOrderClick = () => {
    if (!constructorItems.bun || orderRequest) {
      return;
    }

    if (!isAuth) {
      navigate('/login', { state: { from: location.pathname } });
    } else {
      const burger: string[] = [];
      burger.push(bun!._id);
      burger.push(...ingredients.map((item) => item._id));

      dispatch(orderBurger(burger)).then(() => {
        dispatch(clearConstructor());
        dispatch(ordersUser());
      });
    }
  };

  const closeOrderModal = () => {
    dispatch(clearOrder());
  };

  const price = useMemo(
    () =>
      (constructorItems.bun ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  return (
    <BurgerConstructorUI
      disabled={isOrderDisabled}
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};

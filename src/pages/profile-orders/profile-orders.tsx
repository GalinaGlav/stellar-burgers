import { ProfileOrdersUI } from '@ui-pages';
import { TOrder } from '@utils-types';
import { FC } from 'react';
import { useSelector } from '../../services/store';

export const ProfileOrders: FC = () => {
  const ordersUser = useSelector((state) => state.user.orders);
  const orders: TOrder[] = ordersUser ?? [];

  return <ProfileOrdersUI orders={orders} />;
};

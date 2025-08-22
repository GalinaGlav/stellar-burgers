import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { TOrder } from '@utils-types';
import { FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchDataOrdersAll } from '../../slices/orders';

export const Feed: FC = () => {
  const orders: TOrder[] = useSelector((state) => state.feeds.orders);

  const dispatch = useDispatch();

  if (!orders.length) {
    return <Preloader />;
  }

  return (
    <FeedUI
      orders={orders}
      handleGetFeeds={() => {
        dispatch(fetchDataOrdersAll());
      }}
    />
  );
};

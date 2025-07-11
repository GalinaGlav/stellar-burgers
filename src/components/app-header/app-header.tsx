import { FC } from 'react';
import { AppHeaderUI } from '@ui';
import { useSelector } from '../../services/store';

export const AppHeader: FC = () => {
  const { isAuth, data } = useSelector((state) => state.user);

  return (
    <>
      {isAuth ? (
        <AppHeaderUI userName={data.name} />
      ) : (
        <AppHeaderUI userName='' />
      )}
    </>
  );
};

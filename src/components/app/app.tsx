import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  NotFound404,
  Profile,
  ProfileOrders,
  Register,
  ResetPassword
} from '@pages';
import '../../index.css';
import styles from './app.module.css';

import { AppHeader, IngredientDetails, Modal, OrderInfo } from '@components';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from '../../services/store';
import { useEffect, useState } from 'react';
import { fetchDataIngridients } from '../../slices/ingredients/ingredients';
import { fetchDataOrdersAll } from '../../slices/orders';
import { PrivateProtectedRoute } from '../protected/private-route';
import { getUser, ordersUser } from '../../slices/user/user';
import { Preloader } from '@ui';
import { PublicProtectedRoute } from '../protected/public-route';
import { ModalWrapper } from '../modal-wrapper/modal-wrapper';

const App = () => {
  const location = useLocation();
  const background = location.state && location.state?.background;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isCheked, setIsCheked] = useState<boolean>(false);

  useEffect(() => {
    dispatch(fetchDataOrdersAll());
    dispatch(fetchDataIngridients());
    dispatch(getUser()).finally(() => {
      setIsCheked(true);
    });
    dispatch(ordersUser());
  }, []);

  if (!isCheked) {
    return (
      <div>
        <Preloader />
      </div>
    );
  }
  return (
    <div className={styles.app}>
      <AppHeader />
      <Routes location={background || location}>
        <Route path='*' element={<NotFound404 />} />;
        <Route path='/' element={<ConstructorPage />} />;
        <Route path='/feed' element={<Feed />} />;
        <Route
          path='/login'
          element={
            <PublicProtectedRoute>
              <Login />
            </PublicProtectedRoute>
          }
        />
        ;
        <Route
          path='/register'
          element={
            <PublicProtectedRoute>
              <Register />
            </PublicProtectedRoute>
          }
        />
        ;
        <Route
          path='/forgot-password'
          element={
            <PublicProtectedRoute>
              <ForgotPassword />
            </PublicProtectedRoute>
          }
        />
        ;
        <Route
          path='/reset-password'
          element={
            <PublicProtectedRoute>
              <ResetPassword />
            </PublicProtectedRoute>
          }
        />
        ;
        <Route
          path='/profile'
          element={
            <PrivateProtectedRoute>
              <Profile />
            </PrivateProtectedRoute>
          }
        />
        ;
        <Route
          path='/profile/orders'
          element={
            <PrivateProtectedRoute>
              <ProfileOrders />
            </PrivateProtectedRoute>
          }
        />
        <Route path='/feed/:number' element={<OrderInfo />} />
        ;
        <Route path='/ingredients/:id' element={<IngredientDetails />} />
        <Route
          path='/profile/orders/:number'
          element={
            <PrivateProtectedRoute>
              <OrderInfo />
            </PrivateProtectedRoute>
          }
        />
      </Routes>
      {background && (
        <Routes>
          <Route path='/feed/:number' element={<ModalWrapper />} />
          ;
          <Route
            path='/ingredients/:id'
            element={
              <Modal
                title={'Детали ингредиента'}
                onClose={() => {
                  navigate(-1);
                }}
              >
                <IngredientDetails />
              </Modal>
            }
          />
          <Route
            path='/profile/orders/:number'
            element={
              <PrivateProtectedRoute>
                <ModalWrapper />
              </PrivateProtectedRoute>
            }
          />
        </Routes>
      )}
    </div>
  );
};

export default App;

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
import { fetchDataIngridients } from '../../slices/ingridients';
import { fetchDataOrdersAll } from '../../slices/orders';
import { ProtectedRoute } from '../protected/ProtectedRoute';
import { getUser, ordersUser } from '../../slices/user';
import { Preloader } from '@ui';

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
        <Route path='/login' element={<Login />} />
        ;
        <Route path='/register' element={<Register />} />
        ;
        <Route path='/forgot-password' element={<ForgotPassword />} />
        ;
        <Route path='/reset-password' element={<ResetPassword />} />
        ;
        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        ;
        <Route
          path='/profile/orders'
          element={
            <ProtectedRoute>
              <ProfileOrders />
            </ProtectedRoute>
          }
        />
        <Route path='/feed/:number' element={<OrderInfo />} />
        ;
        <Route path='/ingredients/:id' element={<IngredientDetails />} />
        <Route
          path='/profile/orders/:number'
          element={
            <ProtectedRoute>
              <OrderInfo />
            </ProtectedRoute>
          }
        />
      </Routes>
      {background && (
        <Routes>
          <Route
            path='/feed/:number'
            element={
              <Modal
                title={'Детали заказа'}
                onClose={() => {
                  navigate(-1);
                }}
              >
                <OrderInfo />
              </Modal>
            }
          />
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
              <ProtectedRoute>
                <Modal
                  title={'Детали моего заказа'}
                  onClose={() => {
                    navigate(-1);
                  }}
                >
                  <OrderInfo />
                </Modal>
              </ProtectedRoute>
            }
          />
        </Routes>
      )}
    </div>
  );
};

export default App;

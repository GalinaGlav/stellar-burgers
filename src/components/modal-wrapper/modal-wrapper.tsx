import { FC } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Modal } from '../modal/modal';
import { OrderInfo } from '../order-info';

export const ModalWrapper: FC = () => {
  const { number } = useParams();
  const navigate = useNavigate();
  return (
    <Modal
      title={`#${number}` || 'Заказ оформлен'}
      onClose={() => {
        navigate(-1);
      }}
    >
      <OrderInfo />
    </Modal>
  );
};
